import Head from 'next/head'
import { safeContentList } from '@/lib/cmsList'
import BlogLayout from '@/components/BlogLayout'
import { PostType } from '@/interfaces'
export default function Blog({ data }: { data: PostType[] }) {
  return (
    <>
      <Head>
        <title>Blog & Newsletter | AfricInnovate</title>
        <meta
          name="description"
          content="Read AfricInnovate technology articles and community stories, and subscribe on Substack."
        />
      </Head>
      <BlogLayout title="Our blog" subTitle data={data} />
    </>
  )
}
export async function getServerSideProps() {
  return { props: { data: await safeContentList('blog'), now: Date.now() } }
}
