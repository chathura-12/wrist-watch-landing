import { Canvas } from '@react-three/fiber'
import ModelViewer from './three/ModelViewer'
import StudioLights from './three/StudioLights'

const SceneOverlay = ({isLoaded}) => {
  return (
    <section style={{position: 'fixed', inset: '0', zIndex: '4', pointerEvents: 'none'}} id='product-viewer'>
        <Canvas id="product"
        eventSource={document.body}
        eventPrefix="client"
        camera={{position: [0, 0, 5], fov: 50, near: 0.1, far: 100}}>
          <StudioLights />
          <ModelViewer isLoaded={isLoaded}/>
        </Canvas>
    </section>
  )
}

export default SceneOverlay