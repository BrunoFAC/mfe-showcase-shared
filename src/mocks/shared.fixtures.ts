import type { AppLanguage } from "../i18n";
import type { EmployeeDataDto } from "../types";

type LocalizedCategory = { id: string; name: Record<AppLanguage, string> };

export const CATEGORY_FIXTURES: LocalizedCategory[] = [
	{ id: "electronics", name: { en: "Electronics", pt: "Eletrónica" } },
	{ id: "books", name: { en: "Books", pt: "Livros" } },
	{ id: "home", name: { en: "Home", pt: "Casa" } },
	{ id: "sports", name: { en: "Sports", pt: "Desporto" } },
	{ id: "toys", name: { en: "Toys", pt: "Brinquedos" } },
];

export const ORDER_STATUS_FIXTURES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export const ROLE_FIXTURES = ["viewer", "operator", "admin"];

export const EMPLOYEE_FIXTURE: EmployeeDataDto = {
	id: "E001",
	name: "Ana Silva",
	roles: [
		{ id: "viewer", label: "Viewer" },
		{ id: "operator", label: "Operator" },
		{ id: "admin", label: "Admin" },
	],
};
