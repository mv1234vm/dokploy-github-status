window.STATUS_META = {
  pending: { icon: "loader", label: "En cours", since: "depuis", color: "var(--run)", poll: true },
  success: { icon: "check-circle", label: "Réussi", since: "en", color: "var(--ok)", poll: false },
  failure: { icon: "x-circle", label: "Échoué", since: "après", color: "var(--bad)", poll: false },
  error: { icon: "x-circle", label: "Erreur", since: "après", color: "var(--bad)", poll: false },
};

window.statusMeta = function (status) {
  return window.STATUS_META[status] || { icon: "circle", label: status, since: "", color: "var(--muted)", poll: false };
};

// Ces descriptions sont écrites pour GitHub et répètent le libellé du statut.
window.statusNote = function (description) {
  return /^(Déploiement en cours|Déployé avec succès|Échec du déploiement|Erreur)[ .✅❌]*$/.test(description || "")
    ? ""
    : description || "";
};

window.fmtDuration = function (start, end) {
  var ms = new Date(end || Date.now()) - new Date(start);
  if (start == null || !(ms >= 0)) return "-";
  var s = Math.round(ms / 1000);
  return s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60) + " s";
};
