import { type WebSpeech } from './composition.js';
export declare const RECOGNIZED_OPCODE: string;
export declare const SPEECH_STARTS_OPCODE: string;
/** The runtime features this extension needs: starting hats and hearing project stop. */
export interface HatRuntime {
    startHats(opcode: string): unknown;
    on(event: string, listener: () => void): void;
}
export interface WebSpeechExtensionDependencies {
    runtime: HatRuntime;
    speech?: WebSpeech;
}
type Args = Record<string, unknown>;
type Util = {
    thread?: object;
};
/** Block surface over the Web Speech composition. */
export declare class WebSpeechExtension implements TurboWarpExtension {
    private readonly fixedEditorRuntime;
    private fixedEditorsDispose;
    private lastErrorMessage;
    private readonly speech;
    constructor(deps: WebSpeechExtensionDependencies);
    getInfo(): Record<string, unknown>;
    /** Dynamic menu: the voices of this browser, with an empty entry for the default voice. */
    voiceMenu(): Array<{
        text: string;
        value: string;
    }>;
    isRecognitionSupported(): boolean;
    setRecognitionLanguage(args: Args, util?: Util): void;
    startListening(args: Args, util?: Util): void;
    stopListening(): void;
    isListening(): boolean;
    listenAndWait(_args?: Args, util?: Util): Promise<string>;
    whenSpeechRecognized(): boolean;
    whenSpeechStarts(): boolean;
    recognizedText(): string;
    interimText(): string;
    isSynthesisSupported(): boolean;
    speak(args: Args): void;
    speakAndWait(args: Args, util?: Util): Promise<void>;
    stopSpeaking(): void;
    isSpeaking(): boolean;
    setSpeechLanguage(args: Args, util?: Util): void;
    setSpeechVoice(args: Args, util?: Util): void;
    setSpeechRate(args: Args, util?: Util): void;
    setSpeechPitch(args: Args, util?: Util): void;
    voicesJson(): string;
    lastError(): string;
    private record;
    /** In the `try` of Named Functions the error goes there, and is not kept here. */
    private failed;
    private toScratchBlock;
}
export {};
