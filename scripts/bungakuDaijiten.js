class GlobalManager {
	constructor() {
		this.tocSel = document.getElementById("TOCSel");
		this.entryField = document.getElementById("EntryField");
		this.searchButton = document.getElementById("SearchButton");
		this.gSearchButton = document.getElementById("GSearchButton");
		this.canvas = document.getElementById("Canvas");
		this.URL = 0;
		this.OFFSET = 1;
		this.ENTRIES = 2;
	}
}

const G = new GlobalManager();
const R = new RegulatorNeo();

const header = document.createElement("option");
header. name = "";
header.value = -1;
G.tocSel.appendChild(header);

for (let i = 1; i < preamble.length; i++) {
	const elem = document.createElement("option");
	elem.text = preamble[i][0];
	elem.value = preamble[i][1];
	G.tocSel.appendChild(elem);
}
let elem = document.createElement("option");
elem.disabled = true;
elem.innerHTML = '−・−・−・−・−・−・−・−・−・−';
G.tocSel.appendChild(elem);
for (let i = 1; i < dossier.length; i++) {
	const elem = document.createElement("option");
	elem.text = dossier[i][0];
	elem.value = dossier[i][1];
	G.tocSel.appendChild(elem);
}
elem = document.createElement("option");
elem.disabled = true;
elem.innerHTML = '−・−・−・−・−・−・−・−・−・−';
G.tocSel.appendChild(elem);
for (let i = 1; i < postamble.length; i++) {
	const elem = document.createElement("option");
	elem.text = postamble[i][0];
	elem.value = postamble[i][1];
	G.tocSel.appendChild(elem);
}

G.entryField.addEventListener("keydown", (evt) => {
	if (evt.key === "Enter" && !evt.isComposing) {
		evt.preventDefault();
		indexSearch();
	} else if (evt.key === "Escape") {
		G.entryField.value = "";
	}
	G.entryField.focus();
});

G.entryField.focus();
testConsistency();

function tocChange(val) {
	if (val == -1)  return;
	G.entryField.value = "";
	G.canvas.innerHTML = "";
	G.entryField.focus();
	if (G.tocSel.selectedIndex < 6) {
		windowOpen(preamble[G.URL], val, '付録');
	} else {
		if (val < 0) {
			if (val == -803) {				// 万葉集作者部類
				manyouSakushaLoader();
			} else if (val == -781) {		// 勅撰作者部類
				chokusenSakushaLoader();
			} else if (val == -684) {		// 新葉集作者部類
				shinyouSakushaLoader();
			} else if (val == -937) {		// 和歌史年表
				chronicleLoader();
			}
		} else {
			windowOpen(postamble[G.URL], val, '付録');
		}
	}
}

function indexSearch() {
	G.tocSel.selectedIndex = 0;
	let target = G.entryField.value;
	target = target.replace(/[ァ-ン]/g, function(s) {
		return String.fromCharCode(s.charCodeAt(0) - 0x60);
	});
	if (target.match(/^[0-9０-９]+$/)) {
		target = target.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
		const nombre = Number(target);
		const frame = Math.floor(nombre / 2) + 10
						+ ((nombre > 344) ? 1 : 0)
						+ ((nombre > 544) ? 1: 0)
						+ ((nombre > 940) ? 1: 0);
		windowOpen(contentsIndex[0][G.URL], frame, '本文ページ');
	} else {
		let vol = contentsIndex.length - 1;
		while (vol >= 0) {
			for (let entIdx = contentsIndex[vol][G.ENTRIES].length-1; entIdx >=0; entIdx--) {
				if (R.compare(target, contentsIndex[vol][G.ENTRIES][entIdx]) >= 0) {
					windowOpen(contentsIndex[vol][G.URL], (contentsIndex[vol][G.OFFSET]+entIdx), '検索結果');
					return;
				}
			}
			vol--;
		}
	}
}

function gIndexSearch() {
	G.tocSel.selectedIndex = 0;
	let target = G.entryField.value;
	target = target.replace(/[ァ-ン]/g, function(s) {
		return String.fromCharCode(s.charCodeAt(0) - 0x60);
	});
	if (target.match(/^[0-9０-９]+$/)) {
		target = target.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
		const nombre = Number(target);
		const frame = Math.floor(nombre / 2) + 10
						+ ((nombre > 344) ? 1 : 0)
						+ ((nombre > 544) ? 1: 0)
						+ ((nombre > 940) ? 1: 0);
		windowOpen(contentsIndex[0][G.URL], frame, '本文ページ');
	} else {
		let vol = sougouIndex.length - 1;
		while (vol >= 0) {
			for (let entIdx = sougouIndex[vol][G.ENTRIES].length-1; entIdx >=0; entIdx--) {
				if (R.compare(target, sougouIndex[vol][G.ENTRIES][entIdx]) >= 0) {
					windowOpen(sougouIndex[vol][G.URL], (sougouIndex[vol][G.OFFSET]-entIdx), '総合索引');
					return;
				}
			}
			vol--;
		}
	}
}

function windowOpen(url, page, windowType) {
	window.open(url + page, windowType);
	G.entryField.focus();
}

function clearField() {
	G.tocSel.selectedIndex = 0;
	G.entryField.value = "";
	G.entryField.focus();
}

function testConsistency() {
	let value = "";
	for (let vol = 0; vol < contentsIndex.length; vol++) {
		for (let ent = 0; ent < contentsIndex[vol][G.ENTRIES].length; ent++) {
			if (R.compare(value, contentsIndex[vol][G.ENTRIES][ent]) > 0) {
				console.log(`${value} : ${contentsIndex[vol][G.ENTRIES][ent]}`);
			}
			value = contentsIndex[vol][G.ENTRIES][ent];
		}
	}
	value = "";
	for (let vol = 0; vol < sougouIndex.length; vol++) {
		for (let ent = 0; ent < sougouIndex[vol][G.ENTRIES].length; ent++) {
			if (R.compare(value, sougouIndex[vol][G.ENTRIES][ent]) > 0) {
				console.log(`${value} : ${sougouIndex[vol][G.ENTRIES][ent]}`);
			}
			value = sougouIndex[vol][G.ENTRIES][ent];
		}
	}
}

function iAmBored() {
	G.entryField.value = "";
	G.entryField.focus();
	let volNo = contentsIndex.length - 1;
	while (contentsIndex[volNo][G.ENTRIES].length == 0) {
		volNo--;
	}
	volNo++;
	const randomVol = Math.trunc(Math.random() * volNo);
	const offset = contentsIndex[randomVol][G.OFFSET];
	const randomPage = Math.trunc(Math.random() * contentsIndex[randomVol][G.ENTRIES].length) + offset;
	windowOpen(contentsIndex[randomVol][G.URL], randomPage, '読み物');
}

function manyouSakushaLoader() {
	G.canvas.innerHTML = `<div>万葉集作者部類 - ［<a href="${dossier[0]}${manyouSakusha[0]}" target="資料">凡例はここをクリック</a>］</div>`;
	const table = document.createElement('table');
	G.canvas.appendChild(table);
	let colCounter = 999;
	let row = table.insertRow();
	for (let i = 1; i < manyouSakusha.length; i++) {
		if (++colCounter >= 5) {
			row = table.insertRow();
			colCounter = 0;
		}
		const cell = row.insertCell();
		cell.innerHTML = `<a href="${dossier[0]}${manyouSakusha[0]-i}" target="資料">${manyouSakusha[i]}</a>`;
	}
}

function chokusenSakushaLoader() {
	G.canvas.innerHTML = `<div>勅撰作者部類 - ［<a href="${dossier[0]}${chokusenDanshi[0]-1}" target="資料">凡例はここをクリック</a>］</div>`;

	let data = '<br>';
	data += '男子';
	for (let i = 1; i < chokusenDanshi.length; i++) {
		data += convertToLinks(chokusenDanshi[i], `${dossier[0]}${chokusenDanshi[0]-i}`);
	}
	data += '<br>';

	data += '僧侶';
	for (let i = 1; i < chokusenSouryo.length; i++) {
		data += convertToLinks(chokusenSouryo[i], `${dossier[0]}${chokusenSouryo[0]-i}`);
	}
	data += '<br>';

	data += '女子';
	for (let i = 1; i < chokusenJoshi.length; i++) {
		data += convertToLinks(chokusenJoshi[i], `${dossier[0]}${chokusenJoshi[0]-i}`);
	}
	data += '<br>';

	data += '神仏';
	for (let i = 1; i < chokusenShinbutsu.length; i++) {
		data += convertToLinks(chokusenShinbutsu[i], `${dossier[0]}${chokusenShinbutsu[0]-i}`);
	}
	data += '<br>';

	data += '読人しらず';
	for (let i = 1; i < chokusenFumei.length; i++) {
		data += convertToLinks(chokusenFumei[i], `${dossier[0]}${chokusenFumei[0]-i}`);
	}
	data += '<br>';

	data += '<br><br>';
	let te = document.createElement('textElement');
	te.innerHTML = data;
	G.canvas.appendChild(te);
}

function shinyouSakushaLoader() {
	G.canvas.innerHTML = `<div>新葉集作者部類 - ［<a href="${dossier[0]}${shinyouDanshi[0]-1}" target="資料">凡例はここをクリック</a>］</div>`;

	let data = '<br>';
	data += '男子';
	for (let i = 1; i < shinyouDanshi.length; i++) {
		data += convertToLinks(shinyouDanshi[i], `${dossier[0]}${shinyouDanshi[0]-i}`);
	}
	data += '<br>';

	data += '僧';
	for (let i = 1; i < shinyouSou.length; i++) {
		data += convertToLinks(shinyouSou[i], `${dossier[0]}${shinyouSou[0]-i}`);
	}
	data += '<br>';

	data += '女';
	for (let i = 1; i < shinyouJoshi.length; i++) {
		data += convertToLinks(shinyouJoshi[i], `${dossier[0]}${shinyouJoshi[0]-i}`);
	}
	data += '<br>';

	data += '読人しらず';
	for (let i = 1; i < shinyouFumei.length; i++) {
		data += convertToLinks(shinyouFumei[i], `${dossier[0]}${shinyouFumei[0]-i}`);
	}
	data += '<br>';

	data += '<br><br>';
	let te = document.createElement('textElement');
	te.innerHTML = data;
	G.canvas.appendChild(te);
}

function convertToLinks(str, url) {
	if (str === '')  return '';
	const result = [];
	str = ' ' + str;
	const parts = str.split(/(（[^）]+）)/);

	let currentReading = null;

	for (const part of parts) {
		if (/^（[^）]+）$/.test(part)) {
			if (result.length > 0) result.push('<br>');
			result.push(part);
			currentReading = part.replace(/[（）]/g, '');
		} else {
			for (const char of part) {
				result.push(`<a href="${url}" target="資料">${char}</a> `);
			}
		}
	}
	return result.join('');
}

function chronicleLoader() {
	let breakKey = 0;
	let colCounter = 0;
	const chronicleTable = document.createElement('table');
	let row = chronicleTable.insertRow();;
	for (let idx = chronicleData.length - 1; idx > 0; idx--) {
		const elem = asYear(idx);
		const duration = elem - asYear(idx-1);
		if ((breakKey != duration) || (++colCounter >= 10)) {
			row = chronicleTable.insertRow();
			breakKey = duration;
			colCounter = 0;
		}
		const cell = row.insertCell();
		const str = (elem < 0) ? `B.${Math.abs(elem)}` : elem;
		cell.innerHTML = `<a href="${url}${offset+idx}"  target="年表">${str}〜</a>`;
	}
	G.canvas.appendChild(chronicleTable);
	G.canvas.appendChild(document.createElement('br'));
	G.canvas.appendChild(document.createElement('br'));
}

function asYear(idx) {
	return Number(chronicleData[idx].replace(/^B\./, '-'));
}
