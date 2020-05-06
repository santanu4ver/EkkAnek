const GetCommentsByEvent = `query GetCommentsByEvent(
  $eventId: ID!
  ) {
  getCommentsByEvent(
    eventId: $eventId
    ) {
      items {
        eventId
        content
        createdAt
        authorId
        authorName
        authorImage
        commentId
      }
    }
}`;
  
export default GetCommentsByEvent;