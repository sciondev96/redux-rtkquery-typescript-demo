import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useSelector, useDispatch } from "react-redux";
import { setFilters, clearFilters } from "../store/botSlice";
import { useGetBotsQuery, useAddBotMutation } from "../store/botApiSlice";
import { RootState } from "../store/store";
import { BotFiltersState } from "../store/botSlice";

const BotView: React.FC = (): React.ReactElement => {
  const filters = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch();

  // RTK Query hooks
  const { data: bots = [], isLoading } = useGetBotsQuery(filters, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    // pollingInterval: 10000,
  });
  const [addBot, { isLoading: isAdding }] = useAddBotMutation();

  interface NewBot {
    name: string;
    description: string;
    botType: string;
  }

  interface Cols {
    name: string;
    field: string;
  }

  // DataTable filters state (PrimeReact format)
  const [dataTableFilters, setDataTableFilters] = useState({
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    description: { value: null, matchMode: FilterMatchMode.CONTAINS },
    botType: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });

  const [showAddBot, setShowAddBot] = useState<boolean>(false);
  const [newBot, setNewBot] = useState<NewBot>({
    name: "",
    description: "",
    botType: "",
  });

  const columns: Cols[] = [
    { name: "Name", field: "name" },
    { name: "Description", field: "description" },
    { name: "Bot Type", field: "botType" },
  ];

  // Handle filter changes and clearing from DataTable
  const onFilterChange = (e: any): void => {
    console.log("onFilterChange", e);
    const { filters: newFilters } = e;

    // Update DataTable filters state
    setDataTableFilters({
      name: newFilters.name || {
        value: null,
        matchMode: FilterMatchMode.STARTS_WITH,
      },
      description: newFilters.description || {
        value: null,
        matchMode: FilterMatchMode.CONTAINS,
      },
      botType: newFilters.botType || {
        value: null,
        matchMode: FilterMatchMode.CONTAINS,
      },
    });

    // Check if all filters are cleared
    const allFiltersCleared =
      !newFilters.name?.value &&
      !newFilters.description?.value &&
      !newFilters.botType?.value;

    if (allFiltersCleared) {
      console.log("All filters cleared");
      dispatch(clearFilters());
    } else {
      // Convert DataTable filters to your filter object
      const updatedFilters: BotFiltersState = {
        name: newFilters.name?.value || "",
        description: newFilters.description?.value || "",
        botType: newFilters.botType?.value || "",
      };

      console.log("Filter changed:", updatedFilters);
      dispatch(setFilters(updatedFilters));
    }
  };

  const handleNewBot = (): void => {
    addBot(newBot);
    setNewBot({ name: "", description: "", botType: "" });
    setShowAddBot(false);
  };

  const onNewBotChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setNewBot((prev) => ({ ...prev, [name]: value }));
  };

  const checkDisabled = (): boolean => {
    return (
      newBot.name === "" || newBot.description === "" || newBot.botType === ""
    );
  };

  const onClickShow = (): void => {
    setShowAddBot((val) => !val);
  };

  const renderHeader = (): React.ReactNode => {
    return (
      <>
        <div className="flex">
          <div className="flex justify-content-start flex-1">BOT VIEW</div>
          <div className="flex justify-content-end flex-1">
            <Button label="Add Bot" icon="pi pi-plus" onClick={onClickShow} />
          </div>
        </div>
        <br />
        {showAddBot && (
          <div className="flex gap-3">
            <InputText
              className="flex-1"
              value={newBot.name}
              onChange={onNewBotChange}
              placeholder="Bot Name"
              name="name"
            />
            <InputText
              className="flex-1"
              value={newBot.description}
              onChange={onNewBotChange}
              placeholder="Bot Description"
              name="description"
            />
            <InputText
              className="flex-1"
              value={newBot.botType}
              onChange={onNewBotChange}
              placeholder="Bot Type"
              name="botType"
            />
            <Button
              label={isAdding ? "Adding..." : "Submit"}
              icon="pi pi-plus"
              disabled={checkDisabled() || isAdding}
              onClick={handleNewBot}
            />
          </div>
        )}
      </>
    );
  };

  const header = renderHeader();

  if (isLoading) {
    return (
      <div className="card" style={{ padding: "20px" }}>
        Loading...
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: "20px" }}>
      <DataTable
        value={bots}
        emptyMessage="No bots found"
        paginator
        rows={5}
        rowsPerPageOptions={[5, 10, 20, 50]}
        filterDisplay="row"
        filters={dataTableFilters}
        header={header}
        sortField="name"
        sortOrder={1}
        removableSort
        onFilter={onFilterChange}
      >
        {columns.map((column) => {
          return (
            <Column
              field={column.field}
              header={column.name}
              filter
              key={column.field}
              filterPlaceholder="Search"
              sortable
            />
          );
        })}
      </DataTable>
    </div>
  );
};

export default BotView;
