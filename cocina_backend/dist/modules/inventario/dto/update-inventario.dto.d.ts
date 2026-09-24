export declare class UpdateInventarioDto {
    nombre?: string;
    categoria?: string;
    cantidad?: number;
    unidad?: string;
    stockMinimo?: number;
    precioUnitario?: number;
    proveedor?: string;
    notas?: string;
}
export declare class AjustarStockDto {
    delta: number;
}
