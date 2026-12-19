import { bindings, defineConfig } from 'cf/config'

/**
 * Secret-like files were detected but not read or migrated: .env, dist\server\.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */
export default defineConfig({
    worker: {
        name: 'cocodrulo-dev',
        compatibilityDate: '2026-06-27',
        compatibilityFlags: ['nodejs_compat'],
        workersDev: true,
        previewUrls: true,
        observability: {
            enabled: true,
            headSamplingRate: 1,
            logs: {
                enabled: true,
                headSamplingRate: 1,
                persist: true,
                invocationLogs: true,
            },
            traces: {
                enabled: true,
                persist: true,
                headSamplingRate: 1,
            },
        },
        domains: [
            { hostname: 'cocodrulo.dev', production: true, previews: false },
        ],
        env: {
            DB: bindings.d1({
                name: 'cocodrulo-dev',
                id: '5e478008-6188-4169-b5fc-94af65f3dee2',
            }),
            CACHE: bindings.kv({
                id: '0a6a50c9f17b42acafc393440cada60d',
            }),
            SESSION: bindings.kv({
                id: 'a86de4a7c0da4a6992faae71239bcaa7',
            }),
            MEDIA: bindings.r2({
                name: 'cocodrulo-dev',
            }),
        },
    },
})
