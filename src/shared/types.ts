export interface ItemsRandomResponse {
	title: string
	items: Item[]
}

export interface Item {
	id: string
	name: string
	image: string
	color: string
}
