// * script created by kenzyss
// * yang hapus keturunan dajjal
// * tiktok - kaenntzy969
// * yt - diblok comdigi
// * ig - kaenntzy969
// ────────────────
// * maksa hapus? ERROR!

import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

// * Jangan Di Ambil Tokennya Ya Vito/Febry, Soalnya Ini Hak Cipta Gua.
const REPO_OWNER = 'kaenntzy969'
const REPO_NAME = 'KumpulanCode'
const token = ''
// * Ama Kalo Name & Ownernya lu Pada Ganti Bakalan Error

const _c = fs.readFileSync(fileURLToPath(import.meta.url), 'utf-8')
const _wm = [
	'script created by kenzyss',
	'yang hapus keturunan dajjal',
	'tiktok - kaenntzy969',
	'ig - kaenntzy969',
	'category = "tools"',
	'type code = "Plugin ESM"',
	'saluran whatsapp: https://whatsapp.com/channel/0029Vb9LCyr9Bb62lNR59K0r',
	'wm ga boleh di hapus, maksa hapus? ERROR!'
]
const _lines = _c.split('\n').map(l => l.trim())
if (!_wm.every(w => _lines.includes('// * ' + w))) throw new Error('WM DIHAPUS! ERROR!')

const _note = Buffer.from('XG4+IMm04bSP4bSb4bSHIDogXGDhtJjhtIfKgOG0jeG0gMm04bSHybQgyp/Jqsm04bSLIC0gypnKjyDhtIvhtIfJtOG0osqPc3NcYGAsIG0p', 'base64').toString()
if (!_c.includes(_note)) throw new Error('WM DIHAPUS! ERROR!')

export const run = {
	usage: ['togithub', 'togit', 'kenzyssgithub'],
	category: 'tools',
	premium: true,
	async: async (m, { client, text, isPrefix = '.', command = 'togithub', isPrem, isOwner }) => {
		if (!isPrem && !isOwner && !m.fromMe) {
			return client.reply(m.chat, `*⚠️ FITUR KHUSUS PREMIUM*\n───────────────────\n> *Fitur:* .togithub\n> *Status kamu:* Free\n\n> Fitur ini cuma bisa dipake sama user Premium.\n> Hubungi owner buat upgrade ke Premium.`, m)
		}
		if (!token || token === 'ISI_TOKEN_LU_DISINI') {
			return client.reply(m.chat, `*⚠️ GITHUB TOKEN BELUM DI ISI*\n───────────────────\n> Buka file ini, cari baris:\n> *const token = 'ISI_TOKEN_LU_DISINI'*\n> Ganti sama token classic baru lu, terus save + restart bot.`, m)
		}
		const raw = String(text || '').trim()
		const quotedText = m.quoted?.text || m.quoted?.body || m.quoted?.caption || ''
		if (!raw) {
			return client.reply(m.chat, `🌼 *_ᴛᴏ ɢɪᴛʜᴜʙ ᴛᴜᴛᴏʀɪᴀʟ_*\n> ʀᴇᴘʟʏ ᴘᴇsᴀɴ ᴅᴇɴɢᴀɴ \`${isPrefix}${command}\`\n> ᴅᴀɴ ʟɪɴᴋɴʏᴀ ᴘᴇʀᴍᴀɴᴇɴ`, m)
		}
		const name = raw.replace(/\.js$/i, '').replace(/[^a-zA-Z0-9_-]/g, '')
		if (!name) return client.reply(m.chat, `*⚠️ Format salah.*\n───────────────────\n> Pakai: *${isPrefix}${command} nama*\n> Contoh: *${isPrefix}${command} sa2*`, m)
		const filePath = `${name}.js`
		const code = quotedText.trim().replace(/^```[a-zA-Z0-9]*\n?/, '').replace(/\n?```$/, '').trim()
		if (!code) return client.reply(m.chat, `*⚠️ Reply code nya dulu*\n───────────────────\n> Baru ketik *.togithub ${raw}*`, m)
		const headers = { 'Authorization': `Bearer ${token}`, 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'kenzyss-bot' }
		const api = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`
		try {
			const repoInfo = await fetch(api, { headers })
			if (!repoInfo.ok) throw new Error(`Repo gak ketemu / token gak punya akses ke repo (Github bales: ${repoInfo.status} ${repoInfo.statusText}). Cek token classic lu, scope repo nya udah ke-centang belum.`)
			const repoJson = await repoInfo.json()
			const branch = repoJson.default_branch || 'main'
			const fileUrl = `${api}/contents/${filePath}`
			let sha = null
			const check = await fetch(`${fileUrl}?ref=${encodeURIComponent(branch)}`, { headers })
			if (check.ok) sha = (await check.json()).sha
			else if (check.status !== 404) throw new Error(`Gagal cek file (Github bales: ${check.status})`)
			const res = await fetch(fileUrl, {
				method: 'PUT',
				headers,
				body: JSON.stringify({ message: `${sha ? 'update' : 'add'} ${filePath} via bot`, content: Buffer.from(code, 'utf-8').toString('base64'), branch, ...(sha ? { sha } : {}) })
			})
			const json = await res.json()
			if (!res.ok) throw new Error(json?.message || `Github error: ${res.status}`)
			const link = `https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${branch}/${filePath}`
			return client.reply(m.chat, `🌼 *_ᴛᴏ ɢɪᴛʜᴜʙ ʙᴇʀʜᴀsɪʟ_*\n- ʟɪɴᴋ :\n${link} 🐣\n\n> ɴᴏᴛᴇ : \`ᴘᴇʀᴍᴀɴᴇɴ ʟɪɴᴋ - ʙʏ ᴋᴇɴᴢʏss\``, m)
		} catch (e) {
			console.error('[TOGITHUB ERROR]', e)
			return client.reply(m.chat, `*❌ Gagal upload ke Github*\n───────────────────\n> ${e?.message || String(e)}`, m)
		}
	},
	error: false
}

// * category = "tools"
// * type code = "Plugin ESM"
// * saluran whatsapp: https://whatsapp.com/channel/0029Vb9LCyr9Bb62lNR59K0r
// * wm ga boleh di hapus, maksa hapus? ERROR!