/**
 * $END$
 * @author tylerzzheng
 */
export {}

declare module 'vue' {
	interface ComponentCustomProperties {
		$toUpperCase: (key: string | undefined) => string | undefined
	}
}
