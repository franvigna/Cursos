"""Ubica ffmpeg: el del PATH si existe; si no, el que trae el paquete imageio-ffmpeg (requirements.txt).

En esta máquina ffmpeg no está en el PATH; con esto los scripts de audio andan sin configurar nada.
"""
import shutil


def ffmpeg() -> str:
    en_path = shutil.which("ffmpeg")
    if en_path:
        return en_path
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


FFMPEG = ffmpeg()
