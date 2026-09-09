import * as THREE from "three";

export default function Slide({ id, color, proportions, position, rotation }){
    return(
        <mesh position={position} rotation={rotation}>
            <planeGeometry args={proportions} />
            <meshBasicMaterial color={color} side={THREE.BackSide}/>
            {console.log(`id : ${id}`)}
        </mesh>
    )
}