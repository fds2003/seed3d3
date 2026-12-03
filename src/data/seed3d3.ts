export interface FaqItem {
  question: string;
  answer: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  tip: string;
}

export interface ModelSample {
  id: string;
  name: string;
  category: string;
  description: string;
  src: string;
  poster?: string;
  polyCount: string;
  fileSize: string;
}

export const SITE_CONFIG = {
  domain: "https://seed3d3.com",
  name: "Seed3D 3.0 Companion (seed3d3)",
  title: "Seed3D 3.0 (seed3d3) - Multi-View Image to 3D Model & 3D Director AI",
  description:
    "Explore Seed3D 3.0 (seed3d3) by ByteDance Jimeng / Dreamina. Generate textured 3D models from up to 6 multi-view images, prep your 6-view grids, and build camera & motion prompts for the 3D Director stage.",
  dreaminaUrl: "https://dreamina.capcut.com/",
  jimengUrl: "https://jimeng.jianying.com/",
  disclaimer:
    "Unofficial Companion Tool & Guide for Seed3D 3.0. Not affiliated with or endorsed by ByteDance, Jimeng, or Dreamina.",
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Prepare 1–6 Multi-View Reference Images",
    description:
      "Start with a clean character or object turnaround sheet. Use our 6-View Reference Splitter above to slice a 2×3 or 3×2 sheet into uniform Front, Back, Left, Right, Top, and Bottom PNGs with consistent padding.",
    tip: "Keep lighting neutral and avoid extreme perspective distortion across angles for cleaner texture projection.",
  },
  {
    step: "02",
    title: "Generate Textured 3D Model in Seed3D 3.0",
    description:
      "Upload your 1 to 6 aligned views into Seed3D 3.0 inside Jimeng or Dreamina. The model reconstructs full 360° geometry along with consistent PBR-ready color textures.",
    tip: "6 views (especially Front + Back + Side profiles) drastically reduce hallucinated textures on unseen faces.",
  },
  {
    step: "03",
    title: "Stage & Direct in Canvas & 3D Director",
    description:
      "Bring your generated 3D asset into the Jimeng Canvas and 3D Director stage. Use our Prompt Builder to combine shot framing, camera movement, and character blocking into ready-to-paste scene prompts.",
    tip: "Lock the camera path first (e.g., Slow Orbit or Dolly In), then layer character action for smoother temporal coherence.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Seed3D 3.0 (seed3d3)?",
    answer:
      "Seed3D 3.0 (often searched as seed3d3) is ByteDance's next-generation AI 3D model generation system integrated into Jimeng and Dreamina. It turns 1 to 6 multi-view images of a subject into a complete, textured 3D asset ready for the 3D Director stage.",
  },
  {
    question: "How many reference images does Seed3D 3.0 support?",
    answer:
      "Seed3D 3.0 supports up to 6 multi-view images of the same subject—typically Front, Back, Left, Right, Top, and Bottom (or 3/4) views. Using 4 to 6 consistent views yields much sharper geometry and fewer seam artifacts than a single image.",
  },
  {
    question: "How can I try Seed3D 3.0 for free?",
    answer:
      "You can access Seed3D 3.0 inside ByteDance's Dreamina (global) or Jimeng (China) web platforms, which provide free daily credits for new and active accounts. Use our browser-based 6-View Splitter and Prompt Builder here for free before launching your generation.",
  },
  {
    question: "What 3D formats are used in Seed3D 3.0 workflows?",
    answer:
      "Generated 3D assets are typically previewed and exported in standard web and DCC-friendly formats such as GLB (glTF binary with embedded textures) and OBJ/FBX for downstream use in Blender, Unity, Unreal Engine, or the Jimeng 3D Director canvas.",
  },
  {
    question: "Does this 6-View Splitter upload my images to any server?",
    answer:
      "No. All image slicing, background padding, previewing, and ZIP packaging run 100% locally inside your browser using HTML5 Canvas and JSZip. Your reference art never leaves your device.",
  },
  {
    question: "Is seed3d3.com an official ByteDance website?",
    answer:
      "No. seed3d3.com is an independent, unofficial companion utility and workflow guide built for 3D creators and AI video directors using Seed3D 3.0.",
  },
];

// Lightweight open-source Khronos / Google model-viewer sample GLBs (under 3MB)
export const MODEL_SAMPLES: ModelSample[] = [
  {
    id: "astronaut",
    name: "Sci-Fi Astronaut",
    category: "Character / PBR Texture",
    description:
      "Full-body character reference demonstrating multi-view texture continuity across helmet visor, backpack, and suit folds.",
    src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    polyCount: "~18k tris",
    fileSize: "2.6 MB",
  },
  {
    id: "damaged-helmet",
    name: "Battle-Worn Helmet",
    category: "Hard-Surface Prop",
    description:
      "High-detail metallic & emissive surface ideal for inspecting normal maps, specular highlights, and 360° seam quality.",
    src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
    polyCount: "~15k tris",
    fileSize: "2.8 MB",
  },
  {
    id: "robot-expressive",
    name: "Expressive Robot",
    category: "Stylized Character",
    description:
      "Clean stylized silhouette showing how consistent side and back reference views preserve mechanical joints in 3D.",
    src: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    polyCount: "~12k tris",
    fileSize: "0.9 MB",
  },
];
