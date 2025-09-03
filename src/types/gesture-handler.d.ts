// Declaraciones de tipos para react-native-gesture-handler
declare module 'react-native-gesture-handler' {
  import { ReactNode } from 'react'
  import { ViewStyle } from 'react-native'

  // Tipos básicos
  export interface GestureStateChangeEvent<T = any> {
    nativeEvent: T
    state: number
    numberOfTaps?: number
    translationX?: number
    translationY?: number
    velocityX?: number
    velocityY?: number
    scale?: number
    rotation?: number
  }

  export interface TapGestureHandlerEventPayload {
    x: number
    y: number
    absoluteX: number
    absoluteY: number
    numberOfTaps: number
  }

  export interface PanGestureHandlerEventPayload {
    x: number
    y: number
    absoluteX: number
    absoluteY: number
    translationX: number
    translationY: number
    velocityX: number
    velocityY: number
    state: number
  }

  export interface PinchGestureHandlerEventPayload {
    scale: number
    focalX: number
    focalY: number
    velocity: number
    state: number
  }

  export interface RotationGestureHandlerEventPayload {
    rotation: number
    anchorX: number
    anchorY: number
    velocity: number
    state: number
  }

  export interface FlingGestureHandlerEventPayload {
    x: number
    y: number
    absoluteX: number
    absoluteY: number
    velocityX: number
    velocityY: number
    direction: number
    state: number
  }

  export interface ForceTouchGestureHandlerEventPayload {
    force: number
    maxForce: number
    x: number
    y: number
    absoluteX: number
    absoluteY: number
    state: number
  }

  export interface LongPressGestureHandlerEventPayload {
    x: number
    y: number
    absoluteX: number
    absoluteY: number
    duration: number
    state: number
  }

  // Configuraciones de gestos
  export interface BaseGestureConfig {
    enabled?: boolean
    simultaneousHandlers?: any
    shouldCancelWhenOutside?: boolean
    hitSlop?: number | { top?: number; left?: number; bottom?: number; right?: number }
  }

  export interface PanGestureConfig extends BaseGestureConfig {
    activeOffsetX?: number | number[]
    activeOffsetY?: number | number[]
    failOffsetX?: number | number[]
    failOffsetY?: number | number[]
    minDist?: number
    minVelocity?: number
    minVelocityX?: number
    minVelocityY?: number
    maxPointers?: number
    avgTouches?: boolean
    directions?: number
  }

  export interface TapGestureConfig extends BaseGestureConfig {
    numberOfTaps?: number
    maxDurationMs?: number
    maxDelayMs?: number
    minPointers?: number
    maxPointers?: number
  }

  export interface LongPressGestureConfig extends BaseGestureConfig {
    minDurationMs?: number
    maxDist?: number
  }

  export interface PinchGestureConfig extends BaseGestureConfig {
    minPointers?: number
    maxPointers?: number
  }

  export interface RotationGestureConfig extends BaseGestureConfig {
    minPointers?: number
    maxPointers?: number
  }

  export interface FlingGestureConfig extends BaseGestureConfig {
    numberOfTouches?: number
    direction?: number
  }

  export interface ForceTouchGestureConfig extends BaseGestureConfig {
    minForce?: number
    maxForce?: number
  }

  // Clases de gesture handlers
  export class PanGestureHandler {
    static ref: any
  }

  export class TapGestureHandler {
    static ref: any
  }

  export class LongPressGestureHandler {
    static ref: any
  }

  export class PinchGestureHandler {
    static ref: any
  }

  export class RotationGestureHandler {
    static ref: any
  }

  export class FlingGestureHandler {
    static ref: any
  }

  export class ForceTouchGestureHandler {
    static ref: any
  }

  export class NativeViewGestureHandler {
    static ref: any
  }

  // Gesture API v2
  export class Gesture {
    static Pan(): PanGesture
    static Tap(): TapGesture
    static LongPress(): LongPressGesture
    static Pinch(): PinchGesture
    static Rotation(): RotationGesture
    static Fling(): FlingGesture
    static ForceTouch(): ForceTouchGesture
    static Native(): NativeGesture
    static Manual(): ManualGesture
    static Race(...gestures: Gesture[]): RaceGesture
    static Simultaneous(...gestures: Gesture[]): SimultaneousGesture
    static Exclusive(...gestures: Gesture[]): ExclusiveGesture
    static Sequential(...gestures: Gesture[]): SequentialGesture
  }

  export interface PanGesture {
    onStart(callback: (event: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => void): PanGesture
    onUpdate(callback: (event: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => void): PanGesture
    onEnd(callback: (event: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => void): PanGesture
    onFinalize(callback: (event: GestureStateChangeEvent<PanGestureHandlerEventPayload>) => void): PanGesture
    config(config: PanGestureConfig): PanGesture
  }

  export interface TapGesture {
    onStart(callback: (event: GestureStateChangeEvent<TapGestureHandlerEventPayload>) => void): TapGesture
    onUpdate(callback: (event: GestureStateChangeEvent<TapGestureHandlerEventPayload>) => void): TapGesture
    onEnd(callback: (event: GestureStateChangeEvent<TapGestureHandlerEventPayload>) => void): TapGesture
    onFinalize(callback: (event: GestureStateChangeEvent<TapGestureHandlerEventPayload>) => void): TapGesture
    config(config: TapGestureConfig): TapGesture
  }

  export interface LongPressGesture {
    onStart(callback: (event: GestureStateChangeEvent<LongPressGestureHandlerEventPayload>) => void): LongPressGesture
    onUpdate(callback: (event: GestureStateChangeEvent<LongPressGestureHandlerEventPayload>) => void): LongPressGesture
    onEnd(callback: (event: GestureStateChangeEvent<LongPressGestureHandlerEventPayload>) => void): LongPressGesture
    onFinalize(callback: (event: GestureStateChangeEvent<LongPressGestureHandlerEventPayload>) => void): LongPressGesture
    config(config: LongPressGestureConfig): LongPressGesture
  }

  export interface PinchGesture {
    onStart(callback: (event: GestureStateChangeEvent<PinchGestureHandlerEventPayload>) => void): PinchGesture
    onUpdate(callback: (event: GestureStateChangeEvent<PinchGestureHandlerEventPayload>) => void): PinchGesture
    onEnd(callback: (event: GestureStateChangeEvent<PinchGestureHandlerEventPayload>) => void): PinchGesture
    onFinalize(callback: (event: GestureStateChangeEvent<PinchGestureHandlerEventPayload>) => void): PinchGesture
    config(config: PinchGestureConfig): PinchGesture
  }

  export interface RotationGesture {
    onStart(callback: (event: GestureStateChangeEvent<RotationGestureHandlerEventPayload>) => void): RotationGesture
    onUpdate(callback: (event: GestureStateChangeEvent<RotationGestureHandlerEventPayload>) => void): RotationGesture
    onEnd(callback: (event: GestureStateChangeEvent<RotationGestureHandlerEventPayload>) => void): RotationGesture
    onFinalize(callback: (event: GestureStateChangeEvent<RotationGestureHandlerEventPayload>) => void): RotationGesture
    config(config: RotationGestureConfig): RotationGesture
  }

  export interface FlingGesture {
    onStart(callback: (event: GestureStateChangeEvent<FlingGestureHandlerEventPayload>) => void): FlingGesture
    onUpdate(callback: (event: GestureStateChangeEvent<FlingGestureHandlerEventPayload>) => void): FlingGesture
    onEnd(callback: (event: GestureStateChangeEvent<FlingGestureHandlerEventPayload>) => void): FlingGesture
    onFinalize(callback: (event: GestureStateChangeEvent<FlingGestureHandlerEventPayload>) => void): FlingGesture
    config(config: FlingGestureConfig): FlingGesture
  }

  export interface ForceTouchGesture {
    onStart(callback: (event: GestureStateChangeEvent<ForceTouchGestureHandlerEventPayload>) => void): ForceTouchGesture
    onUpdate(callback: (event: GestureStateChangeEvent<ForceTouchGestureHandlerEventPayload>) => void): ForceTouchGesture
    onEnd(callback: (event: GestureStateChangeEvent<ForceTouchGestureHandlerEventPayload>) => void): ForceTouchGesture
    onFinalize(callback: (event: GestureStateChangeEvent<ForceTouchGestureHandlerEventPayload>) => void): ForceTouchGesture
    config(config: ForceTouchGestureConfig): ForceTouchGesture
  }

  export interface NativeGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): NativeGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): NativeGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): NativeGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): NativeGesture
  }

  export interface ManualGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): ManualGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): ManualGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): ManualGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): ManualGesture
  }

  export interface RaceGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): RaceGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): RaceGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): RaceGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): RaceGesture
  }

  export interface SimultaneousGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): SimultaneousGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): SimultaneousGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): SimultaneousGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): SimultaneousGesture
  }

  export interface ExclusiveGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): ExclusiveGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): ExclusiveGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): ExclusiveGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): ExclusiveGesture
  }

  export interface SequentialGesture {
    onStart(callback: (event: GestureStateChangeEvent) => void): SequentialGesture
    onUpdate(callback: (event: GestureStateChangeEvent) => void): SequentialGesture
    onEnd(callback: (event: GestureStateChangeEvent) => void): SequentialGesture
    onFinalize(callback: (event: GestureStateChangeEvent) => void): SequentialGesture
  }

  // Componentes
  export interface GestureDetectorProps {
    gesture: Gesture | Gesture[]
    children: ReactNode
    style?: ViewStyle
  }

  export interface GestureHandlerRootViewProps {
    children: ReactNode
    style?: ViewStyle
  }

  // Constantes
  export const State: {
    UNDETERMINED: number
    FAILED: number
    BEGAN: number
    CANCELLED: number
    ACTIVE: number
    END: number
  }

  export const Directions: {
    RIGHT: number
    LEFT: number
    UP: number
    DOWN: number
  }

  // Funciones utilitarias
  export function runOnJS<T extends (...args: any[]) => any>(fn: T): T

  // Componentes
  export function GestureDetector(props: GestureDetectorProps): JSX.Element
  export function GestureHandlerRootView(props: GestureHandlerRootViewProps): JSX.Element
  export function PanGestureHandler(props: any): JSX.Element
  export function TapGestureHandler(props: any): JSX.Element
  export function LongPressGestureHandler(props: any): JSX.Element
  export function PinchGestureHandler(props: any): JSX.Element
  export function RotationGestureHandler(props: any): JSX.Element
  export function FlingGestureHandler(props: any): JSX.Element
  export function ForceTouchGestureHandler(props: any): JSX.Element
  export function NativeViewGestureHandler(props: any): JSX.Element
}
