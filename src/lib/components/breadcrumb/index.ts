import Root from './breadcrumb.svelte';
import List from './breadcrumb-list.svelte';
import Item from './breadcrumb-item.svelte';
import Link from './breadcrumb-link.svelte';
import Text from './breadcrumb-text.svelte';
import Page from './breadcrumb-page.svelte';
import Separator from './breadcrumb-separator.svelte';
import Ellipsis from './breadcrumb-ellipsis.svelte';

export {
	Root,
	List,
	Item,
	Link,
	Text,
	Page,
	Separator,
	Ellipsis,
	Root as Breadcrumb,
	List as BreadcrumbList,
	Item as BreadcrumbItem,
	Link as BreadcrumbLink,
	Text as BreadcrumbText,
	Page as BreadcrumbPage,
	Separator as BreadcrumbSeparator,
	Ellipsis as BreadcrumbEllipsis,
};
export { foldTrail, type FoldedTrail } from './fold.js';
