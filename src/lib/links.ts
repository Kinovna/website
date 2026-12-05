/** Public Kinovna repositories on GitHub. */
export const GITHUB = 'https://github.com/Kinovna';
export const SERVER_REPO = `${GITHUB}/kinovna`;
export const CLIENTS_REPO = `${GITHUB}/kinovna-clients`;
export const PLUGINS_REPO = `${GITHUB}/kinovna-plugins`;
export const SDK_REPO = `${GITHUB}/kinovna-sdk`;
export const INSTALL_GUIDE = `${SERVER_REPO}/blob/master/deploy/INSTALL.md`;
export const LICENSE_URL = `${SERVER_REPO}/blob/master/LICENSE`;

/** Server installation on Rocky Linux / RHEL 9 (deploy/ in the server repo). */
export const INSTALL = {
	source: `git clone ${SERVER_REPO}.git && cd kinovna`,
	deps: 'sudo bash deploy/install-rocky9.sh',
	build: 'pnpm install && pnpm build && cargo build --release -p kinovna',
	service: 'sudo bash deploy/setup-kinovna.sh target/release/kinovna /mnt/media'
} as const;
