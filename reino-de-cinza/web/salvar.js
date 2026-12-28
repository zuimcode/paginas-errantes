// Tudo fica só neste aparelho.
const Banco = {
  ler(k) { try { return JSON.parse(localStorage.getItem('cinza:' + k)); } catch { return null; } },
  por(k, v) { try { v == null ? localStorage.removeItem('cinza:' + k) : localStorage.setItem('cinza:' + k, JSON.stringify(v)); return true; } catch { return false; } },
  saves() { try { return Object.keys(localStorage).filter(k => k.startsWith('cinza:save/')).map(k => this.ler(k.slice(6))).filter(s => s?.id && s.attrs).sort((a, b) => b.at - a.at); } catch { return []; } },
};
