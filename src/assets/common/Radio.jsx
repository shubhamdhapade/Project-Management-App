export default function Radio({label, radioList, name, ...props}) {
    return (
        <fieldset
            className="flex flex-col gap-2 my-4"
        >
            <legend className="font-bold text-stone-700">{label}</legend>
            {radioList.map((radio) => (
                <div key={radio.value} className="flex items-center gap-2">
                    <input
                        type="radio"
                        id={radio.value}
                        name={name}
                        value={radio.value}
                        {...props}
                    />
                    <label htmlFor={radio.value} className="text-stone-600">
                        {radio.label}
                    </label>
                </div>
            ))}
        </fieldset>
    );

}