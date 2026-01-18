import Link from 'next/link';

function NotFound() {
  return (
    <main className='text-center space-y-6 mt-4'>
      <h1 className='text-3xl font-semibold'>This product could not be found</h1>
      <Link
        href='/products'
        replace
        className='inline-block bg-zinc-900 text-zinc-50 px-6 py-3 text-lg'>
        Back to all cabins
      </Link>
    </main>
  );
}

export default NotFound;
