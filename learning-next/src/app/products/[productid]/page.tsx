export default function ProductDetails({
  params,
}: {
  params: { productid: string }; //  need to specify type in tsx
}) {
  return <> Product Details {params.productid} </>;
}
