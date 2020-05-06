const ListEvents = `query ListEvents(
    $flagToFetchAll: String!
    $expiresOn: Int!
    $limit: Int!
  ) {
  listEvents(
    flagToFetchAll: $flagToFetchAll
    expiresOn: $expiresOn
    limit: $limit
    ) {
    items {
      id
      authorId
			authorName
			authorImage
			isDateSpecific
			nameActivity
			images
			numberInvitees
      costSharing
      sex
      type
      isLimitedToContacts
      description
      startMonth
      startDate
      endDate
      locationOptions
    }
    nextToken
  }
}`;

export default ListEvents;