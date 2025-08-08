import { auth } from "@clerk/nextjs/server"
import prisma from "../../lib/prisma"
import Post from "./Post"
import InfiniteFeed from "./InfiniteFeed"

//meaning if userProfiledId !=null viewing someones profile
const Feed = async ({ userProfileId }: { userProfileId?: string }) => {

  const { userId } = await auth()
  // console.log("userId ", userId)
  if (!userId) return
  //fetching current logged in user else return 


  //get all followers of the logged in user
  const followings = await prisma.follow.findMany({
    where: {
      followerId: userId
    },
    select: {
      followingId: true
    }
  })
  // console.log("followings  ", followings)
  const followedUserIds = followings.map(f => f.followingId);
  //mapping here on ids 

  //fetching all the posts of the logged in user or the users he follows
  const condn = {
    //only fetching the posts not the comnments here 
    parentPostId: null,
    //  fetches other person's posts OR current user Feed 
    userId: userProfileId || {
      in: [userId, ...followedUserIds],
    },
  };

  const posts = await prisma.post.findMany({
    where: condn,
    take : 3,
    skip : 0 //skip is for pagination
    ,
    orderBy : {createdAt : 'desc'}
  })
  // console.log("posts ",posts)

  return (
    <div className=''>
      {
        posts.map((post) => (
          <div key={post.id}>
            <Post />
          </div>
        ))
      }
      <InfiniteFeed userProfileId={userProfileId}/>
    </div>
  )
}

export default Feed