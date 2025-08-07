import React, { useState } from "react";
import { TabPanel, TabView } from "primereact/tabview";
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import {
  useGetTicketDetailsQuery,
  useGetTicketsQuery,
} from "../store/ticketApiSlice";

interface TabChangeEvent {
  index: number;
}

const TicketView: React.FC = (): React.ReactElement => {
  const [ticketTabs, setTicketTabs] = useState<{ id: string; title: string }[]>(
    []
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Get all tickets for the main table
  const { data: allTickets = [], isLoading: isLoadingTickets } =
    useGetTicketsQuery();

  // Get ticket details for the active tab (skip first tab which is the main table)
  const {
    data: ticketData,
    isLoading: isLoadingDetails,
    error,
  } = useGetTicketDetailsQuery(
    activeIndex > 0 && ticketTabs[activeIndex - 1]
      ? { ticketId: ticketTabs[activeIndex - 1].id }
      : { ticketId: "" },
    {
      skip: activeIndex === 0 || !ticketTabs[activeIndex - 1],
    }
  );

  const handleTabChange = (e: TabChangeEvent): void => {
    setActiveIndex(e.index);
  };

  const openTicketDetails = (ticketId: string, ticketTitle: string): void => {
    const newTab = { id: ticketId, title: ticketTitle };
    setTicketTabs([...ticketTabs, newTab]);
    setActiveIndex(ticketTabs.length + 1);
  };

  return (
    <div className="m-4">
      <h3>Tickets Tab View</h3>
      <div>
        <TabView onTabChange={handleTabChange} activeIndex={activeIndex}>
          {/* Main tab with all tickets */}
          <TabPanel header="All Tickets" key="all-tickets">
            {isLoadingTickets ? (
              <p>Loading tickets...</p>
            ) : (
              <DataTable value={allTickets} emptyMessage="No tickets found">
                <Column field="title" header="Title" />
                <Column field="description" header="Description" />
                <Column field="status" header="Status" />
                <Column
                  header="Actions"
                  body={(rowData) => (
                    <Button
                      label="View Details"
                      icon="pi pi-eye"
                      onClick={() =>
                        openTicketDetails(rowData.id, rowData.title)
                      }
                    />
                  )}
                />
              </DataTable>
            )}
          </TabPanel>

          {/* Dynamic tabs for ticket details */}
          {ticketTabs.map((tab, index) => (
            <TabPanel header={tab.title} key={tab.id}>
              <div>
                {isLoadingDetails && activeIndex === index + 1 && (
                  <p>Loading ticket details...</p>
                )}
                {error && activeIndex === index + 1 && (
                  <p>
                    Error:{" "}
                    {"status" in error
                      ? `Status ${error.status}`
                      : error.message || "Unknown error"}
                  </p>
                )}
                {ticketData && activeIndex === index + 1 && (
                  <div>
                    <h4>{ticketData.title || "No Title"}</h4>
                    <p>
                      {ticketData.description || "No description available"}
                    </p>
                    {ticketData.status && (
                      <p>
                        <strong>Status:</strong> {ticketData.status}
                      </p>
                    )}
                  </div>
                )}
                {activeIndex !== index + 1 && (
                  <p>Click to load ticket details</p>
                )}
              </div>
            </TabPanel>
          ))}
        </TabView>
      </div>
    </div>
  );
};

export default TicketView;
