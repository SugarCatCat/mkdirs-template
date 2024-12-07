varying vec2 v_texcoord;

uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform bool u_isDark; // Theme uniform
uniform float u_time; // Add time uniform for animation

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
float sdRoundRect(vec2 p, vec2 b, float r) {
    vec2 d = abs(p - 0.5) * 4.2 - b + vec2(r);
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}
float sdCircle(in vec2 st, in vec2 center) {
    return length(st - center) * 2.0;
}
float sdPoly(in vec2 p, in float w, in int sides) {
    float a = atan(p.x, p.y) + PI;
    float r = TWO_PI / float(sides);
    float d = cos(floor(0.5 + a / r) * r - a) * length(max(abs(p) * 1.0, 0.0));
    return d * 2.0 - w;
}

/* Rainbow arc SDF with multiple layers */
float sdRainbowLayer(vec2 p, float radius, float thickness) {
    vec2 center = vec2(0.5, 0.45);
    float outerRadius = radius;
    float innerRadius = radius - thickness;
    
    // Flip the shape to open downwards
    p.y = 1.0 - p.y;
    p = p - center;
    
    float dist = length(p);
    float angle = atan(p.x, p.y);
    
    // Limit the arc to about 180 degrees
    if (abs(angle) > PI * 0.8) {
        return 1.0;
    }
    
    float d = abs(dist - (outerRadius + innerRadius) * 0.5) - (outerRadius - innerRadius) * 0.5;
    return d;
}

/* antialiased step function */
float aastep(float threshold, float value) {
    float afwidth = length(vec2(dFdx(value), dFdy(value))) * 0.70710678118654757;
    return smoothstep(threshold - afwidth, threshold + afwidth, value);
}
/* Signed distance drawing methods */
float fill(in float x) { return 1.0 - aastep(0.0, x); }
float fill(float x, float size, float edge) {
    return 1.0 - smoothstep(size - edge, size + edge, x);
}

float stroke(in float d, in float t) { return (1.0 - aastep(t, abs(d))); }
float stroke(float x, float size, float w, float edge) {
    float d = smoothstep(size - edge, size + edge, x + w * 0.5) - smoothstep(size - edge, size + edge, x - w * 0.5);
    return clamp(d, 0.0, 1.0);
}

vec3 getRainbowColor(float t) {
    // Rainbow color gradient
    vec3 colors[7];
    colors[0] = vec3(1.0, 0.0, 0.0);    // Red
    colors[1] = vec3(1.0, 0.5, 0.0);    // Orange
    colors[2] = vec3(1.0, 1.0, 0.0);    // Yellow
    colors[3] = vec3(0.0, 1.0, 0.0);    // Green
    colors[4] = vec3(0.0, 0.5, 1.0);    // Blue
    colors[5] = vec3(0.3, 0.0, 0.8);    // Indigo
    colors[6] = vec3(0.8, 0.0, 1.0);    // Violet
    
    float index = floor(t * 6.0);
    float blend = fract(t * 6.0);
    
    vec3 color1 = colors[int(mod(index, 7.0))];
    vec3 color2 = colors[int(mod(index + 1.0, 7.0))];
    
    return mix(color1, color2, blend);
}

void main() {
    vec2 pixel = 1.0 / u_resolution.xy;
    vec2 st = st0 + 0.5;
    vec2 posMouse = mx * vec2(1., -1.) + 0.5;
    
    /* sdf Circle params */
    float circleSize = 0.3;
    float circleEdge = 0.5;
    
    /* sdf Circle */
    float sdfCircle = fill(
        sdCircle(st, posMouse),
        circleSize,
        circleEdge
    );
    
    float sdf;
    vec4 finalColor;
    
    if (VAR == 0) {
        vec4 rainbowColor = vec4(0.0);
        float baseRadius = 0.4;
        float layerThickness = 0.04;
        
        // Create multiple rainbow layers
        for(float i = 0.0; i < 7.0; i++) {
            float radius = baseRadius - (i * layerThickness);
            sdf = sdRainbowLayer(st, radius, layerThickness * 0.8);
            float mask = fill(sdf, 0.0, 0.01 + sdfCircle * 0.05);
            
            // Add slight animation based on mouse position
            float colorOffset = (i / 7.0) + sin(u_time * 0.5 + i) * 0.02;
            vec3 layerColor = getRainbowColor(colorOffset);
            
            if (u_isDark) {
                // In dark mode, use white with varying opacity
                layerColor = vec3(1.0);
                rainbowColor += vec4(layerColor, mask * 0.15);
            } else {
                // In light mode, use rainbow colors with purple tint
                layerColor = mix(layerColor, vec3(0.7, 0.3, 1.0), 0.3);
                rainbowColor += vec4(layerColor, mask * 0.15);
            }
        }
        
        finalColor = rainbowColor;
    } else if (VAR == 1) {
        sdf = sdCircle(st, vec2(0.5));
        sdf = fill(sdf, 0.6, sdfCircle) * 1.2;
        finalColor = vec4(vec3(sdf), sdf);
    } else if (VAR == 2) {
        sdf = sdCircle(st, vec2(0.5));
        sdf = stroke(sdf, 0.58, 0.02, sdfCircle) * 4.0;
        finalColor = vec4(vec3(sdf), sdf);
    } else if (VAR == 3) {
        sdf = sdPoly(st - vec2(0.5, 0.45), 0.3, 3);
        sdf = fill(sdf, 0.05, sdfCircle) * 1.4;
        finalColor = vec4(vec3(sdf), sdf);
    }
    
    gl_FragColor = finalColor;
}