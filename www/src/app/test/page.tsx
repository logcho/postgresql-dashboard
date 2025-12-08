import AddRow from "./_components/AddRow";
import CreateDatabase from "./_components/CreateDatabase";
import CreateTable from "./_components/CreateTable";
import DatabaseList from "./_components/DatabaseList";
import TableList from "./_components/TableList";
import TableRows from "./_components/TableRows";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen min-w-screen">
      <DatabaseList />
      <TableList dbName="test1" />
      <TableRows dbName="test1" tableName="test_table1" />
      <CreateDatabase />
      <CreateTable />
      <AddRow />
    </div>
  );
}
