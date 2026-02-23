"use client";

import { Bounded } from "@/components/common/Bounded";
import Scene from "./Scene";
import { View } from "@react-three/drei";
import { SodaCanProps } from "@/components/common/SodaCan";

type SkyDiveProps = {
    flavor: SodaCanProps["flavor"];
    sentence: string;
};

const SkyDive = ({ flavor, sentence }: SkyDiveProps) => {
    return (
        <Bounded className="skydive h-screen">

            <View className="h-screen w-screen">
                <Scene
                    flavor={flavor}
                    sentence={sentence}
                />
            </View>
        </Bounded>
    );
};

export default SkyDive;