import { useEffect, useState } from "react";
import * as ScreenOrientation from "expo-screen-orientation";

export default function useOrientation() {
  const [mode, setMode] = useState<"portrait" | "landscape">("portrait");

  useEffect(() => {
    const readOrientation = async () => {
      const orientation = await ScreenOrientation.getOrientationAsync();
      if (
        orientation === ScreenOrientation.Orientation.PORTRAIT_UP ||
        orientation === ScreenOrientation.Orientation.PORTRAIT_DOWN
      ) {
        setMode("portrait");
      } else {
        setMode("landscape");
      }
    };

    readOrientation();

    const subscription = ScreenOrientation.addOrientationChangeListener(({ orientationInfo }) => {
      if (
        orientationInfo.orientation === ScreenOrientation.Orientation.PORTRAIT_UP ||
        orientationInfo.orientation === ScreenOrientation.Orientation.PORTRAIT_DOWN
      ) {
        setMode("portrait");
      } else {
        setMode("landscape");
      }
    });

    return () => {
      ScreenOrientation.removeOrientationChangeListener(subscription);
    };
  }, []);

  return mode;
}