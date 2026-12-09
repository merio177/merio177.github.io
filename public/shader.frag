#ifdef GL_ES 
precision mediump float; 
#endif 

#define PI 3.1415926535

 uniform vec2 u_resolution; 
 uniform float u_time;
 uniform float u_random;

 vec3 colour_palette(float _time) {
    vec3 a = vec3(0.0, 0.5, 0.5);
    vec3 b = vec3(0.0, 0.5, 0.5);
    vec3 c = vec3(0.0, 0.275, 0.183);
    vec3 d = vec3(0.178, 0.678, 0.845);
    return a + b * cos(2.0 * PI * (c * _time + d));
}

float draw_wave(vec2 _snorm, float _phase, float _freq, float _amp, float _thick, float y_offset) {
    float _wave = _snorm.y - y_offset;
    float _x = _snorm.x - _phase;
    _wave += sin(_x * _freq * PI) * _amp;
    _wave = abs(_wave);
    _wave = _thick/_wave;
    return _wave;
}
     
void main(){ 
    vec2 st = gl_FragCoord.xy/u_resolution.xy;
    vec2 snorm = (st*2.0) - 1.0;
    float ratio = u_resolution.x/u_resolution.y;
    // snorm = vec2(snorm.x*ratio, snorm.y);

    vec3 out_color = vec3(0.0);

    const int n_waves = 4;
    float new_time = u_time + u_random;

    for (int i=0; i<n_waves; i++){
        float this_yoffset = mod(float(i+1),2.0) * 2.0 - 1.0;
        float this_phase = (new_time*0.1 + float(i)) * this_yoffset;
        float this_freq = 0.07*float(i+1);
        float this_amp = sin(new_time*0.2) + float(i+1)*0.5;
        float this_thick = 0.01;
        // this_yoffset = -0.34;

        vec3 this_colour = colour_palette(sin(new_time*0.9)*0.5+0.5);
        
        //out_color += draw_wave(snorm, this_phase, this_freq, this_amp, this_thick, this_yoffset) * this_colour;
        out_color = max(out_color,draw_wave(snorm, this_phase, this_freq, this_amp, this_thick, this_yoffset) * this_colour);
    }
        
    gl_FragColor = vec4(out_color, 1.0); 
} 