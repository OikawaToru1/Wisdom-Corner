export default async function Book({ params }: { params: Promise<{ bookName: string }> }) {
    
    const {bookName } = await params;

  return (
    <div>
      <h1>Book {bookName}</h1>
    </div>
  );
}