import { searchVideo } from './lib/search';
import { pickVideoFormat } from './lib/tube.service';

export const Name = (name: string) => `Hello ${name}`;

export interface InfoOptions {
  /** highest height of info.video (video only mp4/avc1), default 720 */
  maxVideoHeight?: number;
}

export function info(videoId: string, options?: InfoOptions) {
  return searchVideo(videoId, options);
}

/**
 * Picks another video quality from info.formats afterwards, without a new request.
 * Video only mp4/avc1, merge it with info.audio.
 */
export function pickVideo(formats: any[], maxHeight = 720) {
  return pickVideoFormat(formats, maxHeight);
}
