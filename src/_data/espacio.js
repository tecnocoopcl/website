// Datos de la última versión de espacio, leídos de los mismos feeds que usa la app para actualizarse.
const latest = require("../espacio/updates/latest.json");
const beta = require("../espacio/updates/beta.json");

// El .deb y el .exe viven junto a los dmg en el pod; el feed firmado solo describe los dmg.
function descargas(feed) {
  const versiones = feed.dmg.url.slice(0, feed.dmg.url.lastIndexOf("/") + 1);
  return {
    version: feed.version,
    // `dmg` es el de Apple Silicon; el de Intel (`dmgX64`) llega con espacio 1.14.0.
    dmgUrl: feed.dmg.url,
    dmgIntelUrl: feed.dmgX64 ? feed.dmgX64.url : null,
    ubuntuUrl: `${versiones}espacio-${feed.version}-amd64.deb`,
    windowsUrl: `${versiones}espacio-${feed.version}-setup-x64.exe`,
  };
}

// La 3.0 sigue en beta, pero es la única versión que mantenemos: el sitio ofrece la última beta
// como descarga principal. Esto solo cambia lo que se descarga desde la web; latest.json (el
// canal estable con que se actualiza la app) no se toca, así que nadie con la 2.x salta solo a la beta.
// Cuando salga la 3.0.0 estable, vuelve a `false`.
const BETA_COMO_DESCARGA = true;

const betaEsMasNueva = !(beta.version === latest.version || beta.version.startsWith(`${latest.version}-`));

module.exports = BETA_COMO_DESCARGA && betaEsMasNueva
  ? { ...descargas(beta), esBeta: true, beta: null }
  : {
      ...descargas(latest),
      esBeta: false,
      // La beta solo se muestra si es más nueva que la estable (si no, ya se publicó).
      beta: betaEsMasNueva ? descargas(beta) : null,
    };
