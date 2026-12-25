import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(94);
Config.setCrf(17);
Config.setAudioBitrate('256k');
Config.setOverwriteOutput(true);
// Draws 3D without a graphics card, so that it also works in the cloud.
Config.setChromiumOpenGlRenderer('swangle');
