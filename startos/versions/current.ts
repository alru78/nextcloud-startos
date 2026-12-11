import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '35.0.3:7',
  releaseNotes: {
    en_US:
      'New Fix Shared Volume Permissions action, for shared volumes whose files Nextcloud lists but cannot open or download. It makes everything in the volume readable and writable by all services, then rescans it.',
    es_ES:
      'Nueva acción Corregir permisos del volumen compartido, para volúmenes compartidos cuyos archivos Nextcloud muestra pero no puede abrir ni descargar. Hace que todo el contenido del volumen sea legible y modificable por todos los servicios y luego lo vuelve a escanear.',
    de_DE:
      'Neue Aktion Berechtigungen des geteilten Volumes korrigieren, für geteilte Volumes, deren Dateien Nextcloud auflistet, aber nicht öffnen oder herunterladen kann. Sie macht alles im Volume für alle Dienste les- und schreibbar und scannt es anschließend neu.',
    pl_PL:
      'Nowa akcja Napraw uprawnienia woluminu współdzielonego, dla woluminów współdzielonych, których pliki Nextcloud wyświetla, ale nie może ich otworzyć ani pobrać. Udostępnia całą zawartość woluminu do odczytu i zapisu wszystkim usługom, a następnie skanuje go ponownie.',
    fr_FR:
      'Nouvelle action Corriger les permissions du volume partagé, pour les volumes partagés dont Nextcloud affiche les fichiers sans pouvoir les ouvrir ni les télécharger. Elle rend tout le contenu du volume lisible et modifiable par tous les services, puis le réanalyse.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
