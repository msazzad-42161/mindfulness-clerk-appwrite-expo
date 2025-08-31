import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Blur, Canvas,center,RadialGradient,Rect, vec } from "@shopify/react-native-skia"
import { SharedValue, useDerivedValue, useSharedValue, withRepeat, withSpring, withTiming } from 'react-native-reanimated';

const {width,height} = Dimensions.get("screen")
// Animation constants
const ANIMATION_CONFIG = {
  durations: {
    MOUNT: 2000,
    SPEAKING_TRANSITION: 600,
    QUIET_TRANSITION: 400,
    PULSE: 1000,
  },
  spring: {
    damping: 10,
    stiffness: 50,
  },
} as const;

// Radius scaling constants
const RADIUS_CONFIG = {
  minScale: 0.6,
  maxScale: 1.4,
  speakingScale: 1.0,
  quietScale: 0.6,
  baseRadius: {
    default: width,
    speaking: width / 4,
  },
} as const;


const CONFIG = {
blur:9,
center:{
    x:width/2,
    y:height/2
}
} as const;
type GradoientPosition = "top"|"center"|"bottom"
interface GradientProps{
    position: GradoientPosition;
    isSpeaking:boolean;
}
function getTargetY(position:GradoientPosition):number{
switch (position){
    case "top":
        return 0
    case "center":
        return CONFIG.center.y
    case "bottom":
        return height
    default:
        return CONFIG.center.y
}
}
function calculateRadiusBounds(radius:number){
    "worklet";
    const min = radius * RADIUS_CONFIG.minScale;
    const max = radius * RADIUS_CONFIG.maxScale;
    return {min,max}  
}
function calculateTargetRadius(baseRadius: number, isSpeaking: boolean) {
  "worklet";
  const {min,max} = calculateRadiusBounds(baseRadius);
  const targetScale = isSpeaking ? RADIUS_CONFIG.speakingScale : RADIUS_CONFIG.quietScale;
  return min + (max-min) * targetScale
}
const Gradient = ({position,isSpeaking}:GradientProps) => {
    const animatedY = useSharedValue(0)
    const radiusScale = useSharedValue(1)
    const baseRadiusValue = useSharedValue(RADIUS_CONFIG.baseRadius.default)
    const mountRadius = useSharedValue(0)
    const center = useDerivedValue(()=>{
        return vec(CONFIG.center.x,animatedY.value)
    })
    const animatedRadius = useDerivedValue(()=>{
        const {min,max} = calculateRadiusBounds(baseRadiusValue.value);
        const calculatedRadius = min + (max-min) * radiusScale.value
        return mountRadius.value < calculatedRadius ? mountRadius.value:calculatedRadius
    })
    useEffect(()=>{
        const targetY = getTargetY(position)
        animatedY.value = withSpring(targetY,ANIMATION_CONFIG.spring)
    },[position,animatedY])
    useEffect(()=>{
        animatedY.value = getTargetY(position)
    },[])
    useEffect(()=>{
        const targetRadius = calculateTargetRadius(RADIUS_CONFIG.baseRadius.default, isSpeaking)
        mountRadius.value = withTiming(targetRadius,{
            duration:ANIMATION_CONFIG.durations.MOUNT
        })
    },[])
    useEffect(()=>{
        const duration = ANIMATION_CONFIG.durations.SPEAKING_TRANSITION
        if(isSpeaking){
            baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.speaking)
            animatedY.value = withTiming(getTargetY("center"),{duration})
        }
        else{
            baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.default)
            animatedY.value = withTiming(getTargetY(position),{duration})
        }
    },[
        isSpeaking,baseRadiusValue,animatedY,position
    ])

    // the breathing effect
    useEffect(()=>{
        if(isSpeaking){
            radiusScale.value = withRepeat(withTiming(RADIUS_CONFIG.speakingScale,{
                duration:ANIMATION_CONFIG.durations.PULSE
            }),-1,true)
        }else{
            radiusScale.value = withTiming(RADIUS_CONFIG.quietScale,{
                duration:ANIMATION_CONFIG.durations.QUIET_TRANSITION
            })
        }
    },[isSpeaking,radiusScale])
  return (
    <View style={StyleSheet.absoluteFill}>
          <Canvas style={{ flex: 1 }}>
      <Rect x={0} y={0} width={width} height={height}>
        <RadialGradient
          c={center}
          r={animatedRadius}
          colors={["#4A90E2", "#87CEEB", "#FFFFFF"]}
        />
        <Blur blur={CONFIG.blur} mode={'clamp'}/>
      </Rect>
    </Canvas>
    </View>
  )
}

export default Gradient

const styles = StyleSheet.create({})