import { useGetHealthQuery } from "../services/api";

function Dashboard() {
    const {
        data, isLoading, isError, error, refetch
    } = useGetHealthQuery();


    return (
        <main className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>AI Helpdesk</h1>
                    <p>Support management dashboard</p>
                </div>

                <button onClick={refetch}>
                    Refresh status
                </button>
            </div>

            <section className="status-card">
                <h2>Backend connectivity</h2>
                {isLoading && <p>Checking server connection... </p>}

                {isError && (
                    <p className="error">
                        API connection failed: {error?.status || "Unknown error"}
                    </p>
                )}

                {data && (
                    <>
                        <p className="success">
                            API: {data.data.status}         
                        </p>
                        <p>Database: {data.data.database}</p>
                        <p>Environment: {data.data.environment}</p>
                    </> 
                )}
            </section>
        </main>
    );
}
export default Dashboard;
