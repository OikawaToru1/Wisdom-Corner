

export default async function Quiz({ params }: { params: Promise<{ bookName: string }> }) {
  const { bookName } = await params;
  return <div>
    <h1>Quiz on : {bookName}</h1>
  </div>;
}