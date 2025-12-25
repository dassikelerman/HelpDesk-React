import axios from "axios";

const API_URL = "http://localhost:4000/tickets";
const  authHeaders= (token: string) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const commentService={
getComment: (ticketId:number, token:string)=>{
    return axios.get(`${API_URL}/${ticketId}/comments`, authHeaders(token));
},
createComment(ticketId:number, token:string, content:string){
    return axios.post(`${API_URL}/${ticketId}/comments`, {content}, authHeaders(token));
}
}