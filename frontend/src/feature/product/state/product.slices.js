
import { createSlice} from '@reduxjs/toolkit'

const productSlice = createSlice({
    name:'products', 
    initialState:{
        sellerProduct:[],
        product:[],
        productDetails:null,
        loading:false,
        error:null
    },
    reducers:{
        setSellerProduct:(state,action)=>{
            state.sellerProduct = Array.isArray(action.payload) ? action.payload : []
        },
        setProduct:(state,action)=>{
            state.product = Array.isArray(action.payload) ? action.payload : []
        },
        setProductDetails:(state,action)=>{
            state.productDetails = action.payload ?? null
        },
        setLoading:(state,action)=>{
            state.loading = action.payload
        },
        setError:(state,action)=>{
            state.error = action.payload
        }
    }
})

export const {setSellerProduct,setProduct,setProductDetails,setLoading,setError} = productSlice.actions

export default productSlice.reducer