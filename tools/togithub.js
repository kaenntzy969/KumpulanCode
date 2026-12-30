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

const _by = Buffer.from('ypnKjyDhtIvhtIfJtOG0osqPc3M=', 'base64').toString()
if (!['ᴛᴇxᴛ - ', 'ғɪʟᴇ - '].every(t => _c.includes(t + _by + '*'))) throw new Error('WM DIHAPUS! ERROR!')

export const run = {
	usage: ['togithub', 'togit', 'kenzyssgithub'],
	category: 'tools',
	premium: true,
	async: async (m, { client, text, isPrem, isOwner }) => {
		if (!isPrem && !isOwner && !m.fromMe) {
			return client.reply(m.chat, `*⚠️ FITUR KHUSUS PREMIUM*\n───────────────────\n> *Fitur:* .togithub\n> *Status kamu:* Free\n\n> Fitur ini cuma bisa dipake sama user Premium.\n> Hubungi owner buat upgrade ke Premium.`, m)
		}
		if (!token || token === 'ISI_TOKEN_LU_DISINI') {
			return client.reply(m.chat, `*⚠️ GITHUB TOKEN BELUM DI ISI*\n───────────────────\n> Buka file ini, cari baris:\n> *const token = 'ISI_TOKEN_LU_DISINI'*\n> Ganti sama token classic baru lu, terus save + restart bot.`, m)
		}
		const raw = String(text || '').trim()
		const quotedText = m.quoted?.text || m.quoted?.body || m.quoted?.caption || ''
		if (!raw) {
			return client.reply(m.chat, `✦ *TOGITHUB* ✦\n───────────────────\n> *FORMAT*\n> *.togithub <category|name>*\n\n> *CARA PAKAI*\n> Reply code / file .zip + ketik:\n> *.togithub sa2* (langsung file)\n> *.togithub tools|sa2* (masuk folder)\n> Kalau nama file udah ada, bakal di *update / timpa*\n\n> Contoh hasil:\n> https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/main/tools/sa2.js`, m)
		}
		let [category, name] = raw.includes('|') ? raw.split('|').map(s => s.trim()) : ['', raw]
		category = String(category || '').toLowerCase().replace(/[^a-z0-9_-]/g, '')
		name = String(name || '').replace(/\.js$/i, '').replace(/[^a-zA-Z0-9_-]/g, '')
		if ((raw.includes('|') && !category) || !name) return client.reply(m.chat, `*⚠️ Format salah.*\n───────────────────\n> Pakai: *.togithub <category|name>*\n> Contoh: *.togithub tools|sa2*`, m)
		const q = m.quoted
		const info = q?.msg || q || {}
		const docName = String(q?.fileName || info.fileName || '')
		const mime = String(info.mimetype || q?.mimetype || '')
		const isZip = /\.zip$/i.test(docName) || /zip/i.test(mime)
		const fileName = `${name}.${isZip ? 'zip' : 'js'}`
		const filePath = category ? `${category}/${fileName}` : fileName
		const folder = category ? `${category}/${name}` : name
		const isJsDoc = /\.js$/i.test(docName)
		const code = quotedText.trim().replace(/^```[a-zA-Z0-9]*\n?/, '').replace(/\n?```$/, '').trim()
		if (!isZip && !isJsDoc && !code) return client.reply(m.chat, `*⚠️ Reply code nya dulu*\n───────────────────\n> Baru ketik *.togithub ${raw}*`, m)
		const headers = { 'Authorization': `Bearer ${token}`, 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'kenzyss-bot' }
		const api = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`
		try {
			let data = Buffer.from(code, 'utf-8')
			if (isZip || isJsDoc) {
				data = await q.download()
				if (!Buffer.isBuffer(data) || !data.length) throw new Error('Gagal download file, coba kirim ulang filenya.')
				if (data.length > 25 * 1024 * 1024) throw new Error('File kegedean, maksimal 25 MB.')
			}
			const repoInfo = await fetch(api, { headers })
			if (!repoInfo.ok) throw new Error(`Repo gak ketemu / token gak punya akses ke repo (Github bales: ${repoInfo.status} ${repoInfo.statusText}). Cek token classic lu, scope repo nya udah ke-centang belum.`)
			const repoJson = await repoInfo.json()
			const branch = repoJson.default_branch || 'main'
			const fileUrl = `${api}/contents/${filePath}`
			if (isZip) {
				const AdmZip = (await import('adm-zip')).default
				const gh = async (path, method = 'GET', body) => {
					const r = await fetch(`${api}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
					const j = await r.json()
					if (!r.ok) throw new Error(j?.message || `Github error: ${r.status}`)
					return j
				}
				// file rahasia & folder berat sengaja dilewati
				const blocked = /^(node_modules|\.git|\.env.*|creds\.json|sessions?|.*[-_]session|auth_info.*)$/i
				const all = new AdmZip(data).getEntries().filter(e => !e.isDirectory)
				const files = all.filter(e => !e.entryName.split(/[\\/]/).some(x => x === '..' || blocked.test(x)))
				if (!files.length) throw new Error('Gak ada file yang bisa di-upload dari zip ini.')
				if (files.length > 200) throw new Error(`Kebanyakan file (${files.length}), maksimal 200.`)
				if (files.reduce((n, e) => n + e.header.size, 0) > 50 * 1024 * 1024) throw new Error('Isi zip kegedean, maksimal 50 MB setelah diekstrak.')
				const head = (await gh(`/git/ref/heads/${branch}`)).object.sha
				const baseTree = (await gh(`/git/commits/${head}`)).tree.sha
				const tree = []
				for (const e of files) {
					const blob = await gh('/git/blobs', 'POST', { content: e.getData().toString('base64'), encoding: 'base64' })
					const path = e.entryName.replace(/\\/g, '/').replace(/^\/+/, '')
					tree.push({ path: `${folder}/${path}`, mode: '100644', type: 'blob', sha: blob.sha })
				}
				const newTree = await gh('/git/trees', 'POST', { base_tree: baseTree, tree })
				const commit = await gh('/git/commits', 'POST', { message: `upload ${folder} via bot`, tree: newTree.sha, parents: [head] })
				await gh(`/git/refs/heads/${branch}`, 'PATCH', { sha: commit.sha })
				return client.reply(m.chat, `*💾 sᴜᴋsᴇs ᴄᴏɴᴠᴇʀᴛ ғɪʟᴇ - ʙʏ ᴋᴇɴᴢʏss*\n> *ʟɪɴᴋ : https://github.com/${REPO_OWNER}/${REPO_NAME}/tree/${branch}/${folder}*`, m)
			}
			let sha = null
			const check = await fetch(`${fileUrl}?ref=${encodeURIComponent(branch)}`, { headers })
			if (check.ok) sha = (await check.json()).sha
			else if (check.status !== 404) throw new Error(`Gagal cek file (Github bales: ${check.status})`)
			const res = await fetch(fileUrl, {
				method: 'PUT',
				headers,
				body: JSON.stringify({ message: `${sha ? 'update' : 'add'} ${filePath} via bot`, content: data.toString('base64'), branch, ...(sha ? { sha } : {}) })
			})
			const json = await res.json()
			if (!res.ok) throw new Error(json?.message || `Github error: ${res.status}`)
			const link = `https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${branch}/${filePath}`
			const title = isJsDoc ? '*💾 sᴜᴋsᴇs ᴄᴏɴᴠᴇʀᴛ ғɪʟᴇ - ʙʏ ᴋᴇɴᴢʏss*' : '*📄 sᴜᴋsᴇs ᴄᴏɴᴠᴇʀᴛ ᴛᴇxᴛ - ʙʏ ᴋᴇɴᴢʏss*'
			return client.reply(m.chat, `${title}\n> *ʟɪɴᴋ : ${link}*`, m)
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