import privateClient from "../client/private.client";

const favoriteEndpoints = {
    list: "user/favorites",
    add: "user/favorites",
    remove: ({ favoriteId }) => `user/favorites/${favoriteId}`
};

const favoriteApi  = {
    getList: async ({ mediaType }) => {
     try {
        const response = await privateClient.get(favoriteEndpoints.list);

        return { response };
     } catch (err) { return { err }; }
    },
    add: async ({
        mediaId,
        mediaType,
        mediaTitle,
        mediaPoster,
        MediaRate
    }) => {
        try {
            const response = await privateClient.post(
                favoriteEndpoints.add,
                {
                    mediaId,
                    mediaType,
                    mediaTitle,
                    mediaPoster,
                    MediaRate
                }
            );

            return { response };
        } catch (err) { return { err}; }
    }, 
    remove: async ( { favoriteId }) => {
        try {
            const response = await privateClient.delete(favoriteEndpoints.delete({ favoriteId})) 

            return { response };
        } catch (err) { return { err}; }
    }

};

export default  favoriteApi;