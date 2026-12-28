import { useMemo } from "react";

import { useBntTranslate } from "hooks/use-bnt-translate";

import { ActionCell } from "./action-cell";
import { cellFactory } from "./cell-factory";
import { headerFactory } from "./header-factory";
import type { TTableConfig } from "./types";
import { CellContext, createColumnHelper, DeepKeys } from "@tanstack/react-table";
import { TBaseModel } from "@/types/model";

export const useTableConfig = <T extends TBaseModel>(config: TTableConfig<T>) => {
	const columnHelper = useMemo(() => createColumnHelper<T>(), []);
	const { translate } = useBntTranslate();
	const columnsConfig = useMemo(() => {
		return config.columns.map((x) => {
			const accessor: DeepKeys<T> = x.accessor as DeepKeys<T>;
			return columnHelper.accessor<any, any>(accessor, {
				cell: cellFactory(x),
				header: () => headerFactory(x, (value) => translate(value, { capitalize: true })),
				enableSorting: x.enableSorting,
				enableColumnFilter: x.enableColumnFilter,
				...(x.filterFn ? { filterFn: x.filterFn } : null),
			});
		});
	}, [config, columnHelper, translate]);

	const actionsConfig = useMemo(() => {
		if (config.actions || config.headerActions) {
			const cellActions = config.actions || {};
			const headerActions = config.headerActions || {};
			return [
				columnHelper.accessor<any, any>("actions", {
					cell: (info: CellContext<T, string>) => <ActionCell rowId={info.row.original.id} actions={Object.values(cellActions)} />,
					header: Object.values(headerActions).length ? () => <ActionCell actions={Object.values(headerActions)} /> : "",
					enableSorting: false,
					enableColumnFilter: false,
				}),
			];
		}
		return [];
	}, [config, columnHelper]);

	const tableConfig = useMemo(() => {
		return [...columnsConfig, ...actionsConfig];
	}, [actionsConfig, columnsConfig]);

	return { tableConfig, columnsConfig, actionsConfig };
};
