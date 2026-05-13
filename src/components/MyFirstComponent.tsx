interface ComponentProps {
    name: string;
}

function MyFirstComponent( props : ComponentProps) {
    return <div>
        Meu primeiro componente, nome:{props.name}
        </div>
}

export default MyFirstComponent;