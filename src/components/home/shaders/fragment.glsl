varying vec2 v_texcoord;

uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_pixelRatio;

/* common constants */
#ifndef PI
#define PI 3.1415926535897932384626433832795
#endif
#ifndef TWO_PI
#define TWO_PI 6.2831853071795864769252867665590
#endif

/* variation constant */
#ifndef VAR 
#define VAR 0
#endif

/* Coordinate and unit utils */
#ifndef FNC_COORD
#define FNC_COORD
vec2 coord(in vec2 p) {
    p = p / u_resolution.xy;
    // correct aspect ratio
    if (u_resolution.x > u_resolution.y) {
        p.x *= u_resolution.x / u_resolution.y;
        p.x += (u_resolution.y - u_resolution.x) / u_resolution.y / 2.0;
    } else {
        p.y *= u_resolution.y / u_resolution.x;
        p.y += (u_resolution.x - u_resolution.y) / u_resolution.x / 2.0;
    }
    // centering
    p -= 0.5;
    p *= vec2(-1.0, 1.0);
    return p;
}
#endif

#define st0 coord(gl_FragCoord.xy)
#define mx coord(u_mouse * u_pixelRatio)

/* signed distance functions */
float sdCircle(in vec2 st, in vec2 center) {
    return length(st - center) * 2.0;
}

/* antialiased step function */
float aastep(float threshold, float value) {
    float afwidth = length(vec2(dFdx(value), dFdy(value))) * 0.70710678118654757;
    return smoothstep(threshold - afwidth, threshold + afwidth, value);
}

/* Signed distance drawing methods */
float fill(float x, float size, float edge) {
    return 1.0 - smoothstep(size - edge, size + edge, x);
}

void main() {
    vec2 st = st0 + 0.5;
    vec2 posMouse = mx * vec2(1., -1.) + 0.5;
    
    /* sdf Circle params */
    float circleSize = 0.5; // Increased size for a larger circle
    float circleEdge = 0.01; // Sharp edge for clear shape
    
    /* Draw half circle */
    float sdf = sdCircle(st, posMouse);
    float circle = fill(sdf, circleSize, circleEdge);
    
    // Only show the top half of the circle
    if(st.y < posMouse.y) {
        circle = 0.0;
    }
    
    // Create a gradient color based on position
    vec3 gradientColor = vec3(0.4, 0.6, 1.0); // Base color (light blue)
    gradientColor += vec3(0.2) * sin(st.x * PI); // Add some variation
    
    // Set color with semi-transparency
    vec4 color = vec4(gradientColor, circle * 0.8); // 0.8 for semi-transparency
    gl_FragColor = color;
}