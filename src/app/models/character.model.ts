export interface Character {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

export interface ApiMeta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface ApiLinks {
  first: string;
  previous: string;
  next: string;
  last: string;
}

export interface CharactersResponse {
  items: Character[];
  meta: ApiMeta;
  links: ApiLinks;
}