
import { createProduct, getSellerProduct, getAllProduct, getProductDetails,addProductVariant } from "../services/product.api";
import { setSellerProduct, setProduct, setProductDetails, setLoading, setError } from "../state/product.slices";
import { useDispatch } from 'react-redux'


export function useProduct() {

    const dispatch = useDispatch()

    const handleCreateProduct = async (FormData) => {
        try {
            dispatch(setError(null))
            const data = await createProduct(FormData)
            return data.product
        } catch (error) {
            const message = error.response?.data?.message || error.message || 'Failed to create product'
            dispatch(setError(message))
            throw error
        }
    }

   const handleGetSellerProduct = async () => {
    try {
        dispatch(setLoading(true))
        dispatch(setError(null))
        const data = await getSellerProduct();

        if (!data || typeof data !== 'object' || !Array.isArray(data.products)) {
            throw new Error('Invalid seller products response from server');
        }

        dispatch(setSellerProduct(data.products));
        return data.products;
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to fetch seller products';
        dispatch(setError(message));
        dispatch(setSellerProduct([]));
        return [];
    } finally {
        dispatch(setLoading(false));
    }
}

    const handleGetAllProduct = async () => {
        try {
            dispatch(setLoading(true))
            dispatch(setError(null))
            const data = await getAllProduct()

            if (!data || typeof data !== 'object' || !Array.isArray(data.product)) {
                throw new Error('Invalid products response from server')
            }

            dispatch(setProduct(data.product))
            return data.product
        } catch (error) {
            const message = error.response?.data?.message || error.message || 'Failed to fetch products'
            dispatch(setError(message))
            dispatch(setProduct([]))
            return []
        } finally {
            dispatch(setLoading(false))
        }
    }

    const handleGetProductDetails = async (productId) => {
        try {
            dispatch(setError(null))
            const data = await getProductDetails(productId)
            dispatch(setProductDetails(data?.product || null))
            return data?.product || null
        } catch (error) {
            const message = error.response?.data?.message || error.message || 'Failed to fetch product details'
            dispatch(setError(message))
            dispatch(setProductDetails(null))
            return null
        }
    }

    const handleAddProductVariant = async(productId,newProductVariant)=>{

        const data = await addProductVariant(productId,newProductVariant)
        return data
    }

    return {
        handleCreateProduct,
        handleGetSellerProduct,
        handleGetAllProduct,
        handleGetProductDetails,
        handleAddProductVariant
    }

}