const CommentOnEvent = `mutation CommentOnEvent(
    $eventId: ID!
    $content: String!
    $createdAt: String!
    $authorId: ID!
    $authorName: String!
    $authorImage: String!
    ) {
    commentOnEvent
    (
        eventId: $eventId
        content: $content
        createdAt: $createdAt
        authorId: $authorId
        authorName: $authorName
        authorImage: $authorImage
    )
    {
        eventId
        content
        createdAt
        authorId
        authorName
        authorImage
        commentId
    }
}`;

export default CommentOnEvent;