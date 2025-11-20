# Reflection Questions

- Why was it important to re-format the data from the Useless Facts API before sending it to your own client? What are the benefits of an API providing a clean, minimal response?

Because Useless Fact APi return data that was not useful for the user, we retrieve what we want fro it and sent to the the user. This action minimize the data size sent to the user.

- In the catch block, why is it better to send a generic error message to the client instead of the actual error object from axios?

For readability and user friendly message, the technical lingo should remain in the backend for the developer to decipher.

- How might you modify this application to get a fact in a different language if the external API supported it (e.g., with a query parameter like ?language=de)?

I will add the query to my api, read that query and then use it in the useless Fact API as a query. (ex. GET `/api/v2/facts/random?language=en`)
