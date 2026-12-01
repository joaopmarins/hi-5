// Monta o link do WhatsApp; devolve '' se o número não for válido (10 a 13 dígitos).
function whatsappUrl(number, message) {
  let d = String(number || '').replace(/\D/g, '');
  if (d.length < 10 || d.length > 13) return '';
  if (!d.startsWith('55')) d = '55' + d;
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(message);
}
if (typeof module !== 'undefined') module.exports = { whatsappUrl };
