import { Html, useProgress } from "@react-three/drei";

import Logo from "./Logo";

const CanvasLoader = () => {
  const { progress } = useProgress();
  return (
    <Html
      as='div'
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Logo
        variant='full'
        size={52}
        animate='assemble'
        alt='Loading 3D scene'
      />
      <p
        style={{
          fontSize: 14,
          color: "#F5F5F5",
          fontWeight: 800,
          marginTop: 16,
        }}
      >
        {progress.toFixed(2)}%
      </p>
    </Html>
  );
};

export default CanvasLoader;
