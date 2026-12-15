import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// El audio de cada capítulo vive en cursos/<curso>/<NN-slug>/audio/ (staticFile('<curso>/<NN-slug>/audio/...')).
Config.setPublicDir('cursos');
