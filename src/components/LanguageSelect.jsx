import { LANGUAGES, SOURCE_LANGUAGES } from '../constants/languages'
import { Select } from './ui/Select'

export const LanguageSelect = ({
  value,
  onChange,
  includeAuto = false,
  label,
  id,
  className,
}) => {
  const options = includeAuto ? SOURCE_LANGUAGES : LANGUAGES

  return (
    <label className={className} htmlFor={id}>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <Select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name} - {language.region}
          </option>
        ))}
      </Select>
    </label>
  )
}
