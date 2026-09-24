export declare class DescuentoPorcionDto {
    id: number;
    cantidad: number;
}
export declare class RegistrarVentaDto {
    tipoVenta: string;
    concepto: string;
    monto: number;
    categoria?: string;
    descuentos: DescuentoPorcionDto[];
}
