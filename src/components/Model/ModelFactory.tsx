import { Clone, useGLTF } from "@react-three/drei";

import type { Patent, Shape } from "../../data/patents";

import { TriangleCraft } from "./TriangleCraft";
import { EmCoils } from "./EmCoils";
import { GyroRotor } from "./GyroRotor";
import { PlasmaCraft } from "./PlasmaCraft";
import { LiftVehicle } from "./LiftVehicle";
import { MonopoleBeam } from "./MonopoleBeam";
import { StealthVehicle } from "./StealthVehicle";
import { GenericCraft } from "./GenericCraft";

type ProceduralModel = (props: { patent: Patent }) => React.ReactElement;

const SHAPE_MODELS: Record<Shape, ProceduralModel> = {
  "triangle-craft": TriangleCraft,
  "em-coils": EmCoils,
  "gyro-rotor": GyroRotor,
  "plasma-craft": PlasmaCraft,
  "lift-vehicle": LiftVehicle,
  "monopole-beam": MonopoleBeam,
  "stealth-vehicle": StealthVehicle,
  "generic-craft": GenericCraft,
};

function GltfModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  // drei <Clone> manages the cloned graph's lifecycle (dispose of unique
  // resources) without corrupting the shared geometry/material cache from
  // useGLTF — unlike an inline scene.clone() passed to <primitive>.
  return <Clone object={scene} />;
}

export function ModelFactory({ patent }: { patent: Patent }) {
  if (patent.modelUrl) {
    return <GltfModel url={patent.modelUrl} />;
  }

  const ProceduralComponent = SHAPE_MODELS[patent.shape] ?? GenericCraft;
  return <ProceduralComponent patent={patent} />;
}
