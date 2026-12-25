varying float vDisplacement;
varying vec3 vViewOffset;
varying vec3 vViewNormal;

void main() {
    // Color palette
    vec3 blueLight = vec3(0.0, 230.0, 255.0) / 255.0;
    vec3 blueDeep  = vec3(0.0, 60.0, 255.0) / 255.0;
    vec3 orange    = vec3(255.0, 91.0, 0.0) / 255.0;
    vec3 peach     = vec3(255.0, 193.0, 61.0) / 255.0; 

    vec3 direction = normalize(vViewOffset);

    // Surface normals
    vec3 surfaceNormal = normalize(
        cross(dFdx(vViewOffset), dFdy(vViewOffset)));

    vec3 N = normalize(
        mix(normalize(vViewNormal), surfaceNormal, 0.35));

    // Organic color mixing
    float fold = smoothstep(2.42, 4.58, vDisplacement);

    float blend = smoothstep(
        -0.45,
        0.55,
        direction.x +
        direction.y * 0.38 +
        (fold - 0.5) * 0.35);

    // Lighting
    vec3 lightDirection = normalize(vec3(-0.3, 0.9, 0.8));

    float light = max(dot(N, lightDirection), 0.0);

    float rim = pow(
        1.0 - clamp(N.z, 0.0, 1.0),
        1.6);

    float blueHighlight = clamp(
        rim * 0.85 + light * 0.35,
        0.0,
        1.0);

    float warmHighlight = clamp(
        light * 0.8 + rim * 0.55,
        0.0,
        1.0);

    vec3 coldColor = mix(blueDeep, blueLight, blueHighlight);
    vec3 warmColor = mix(orange, peach, warmHighlight);

    vec3 color = mix(coldColor, warmColor, blend);

    // Surface shadow
    color *= mix(1.0, 1.2, light);

    gl_FragColor = vec4(color, 1.0);
}