export const vertexShader = `
    uniform float u_time;
    uniform vec2 u_resolution;
    void main() {
       
        float newX = sin(position.x * u_time) * sin(position.y * u_time);
        vec3 newPosition = vec3(newX, position.y, position.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
`;

export const fragmentShader = `
    uniform float u_time;
    uniform vec2 u_resolution;
    
    void main() {
       vec2 st = gl_FragCoord.xy / u_resolution;
       gl_FragColor = vec4(0.2, sin(u_time / st.x), cos(u_time / st.y), 1.0); 
    }
`;