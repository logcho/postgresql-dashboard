import DatabaseList from "./_components/DatabaseList";
import TableList from "./_components/TableList";
import TableRows from "./_components/TableRows";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen min-w-screen">
      <DatabaseList />
      <TableList dbName="khaya_test" />
      <TableRows dbName="khaya_test" tableName="locations" />
    </div>
  );
}
