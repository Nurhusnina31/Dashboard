import {useEffect,useState,} from "react"
import {X,} from "lucide-react"

import type {ParameterData,} from "../../types/profile"
import "./editParameter.css"

type EditParameterModalProps = {

  isOpen: boolean

  parameter:
    ParameterData | null

  onClose: () => void

  onSave:
    (
      parameter: ParameterData
    ) => void
}


function EditParameterModal({
  isOpen,
  parameter,
  onClose,
  onSave,
}: EditParameterModalProps) {

  const [
    selectedUnit,
    setSelectedUnit,
  ] = useState("")


  const [
    decimalPlaces,
    setDecimalPlaces,
  ] = useState(2)



  useEffect(() => {

    if (!parameter) {
      return
    }


    setSelectedUnit(
      parameter.unit
    )


    setDecimalPlaces(
      parameter.decimalPlaces
    )

  }, [parameter])



  if (
    !isOpen ||
    !parameter
  ) {
    return null
  }



  const handleSave = () => {

    onSave({

      ...parameter,

      unit:
        selectedUnit,

      decimalPlaces:
        decimalPlaces,

    })
  }



  const exampleValue =
    21.4353454



  return (

    <div
      className="parameter-modal-overlay"

      onClick={onClose}
    >

      <div
        className="parameter-modal"

        onClick={(e) =>
          e.stopPropagation()
        }
      >


        {/* HEADER */}

        <div className="parameter-modal-header">

          <div>

            <h3>
              Edit Parameter
            </h3>

            <p>
              Configure display settings for{" "}
              {parameter.name}.
            </p>

          </div>


          <button
            type="button"
            className="parameter-modal-close"

            onClick={
              onClose
            }
          >

            <X size={18} />

          </button>

        </div>



        {/* BODY */}

        <div className="parameter-modal-body">


          {/* PARAMETER */}

          <div className="parameter-form-group">

            <label>
              Parameter
            </label>

            <input
              type="text"

              value={
                parameter.name
              }

              disabled
            />

          </div>



          {/* FORMULA */}

          <div className="parameter-form-group">

            <label>
              Formula
            </label>

            <input
              type="text"

              value={
                parameter.formula
              }

              disabled
            />

          </div>



          {/* DESCRIPTION */}

          <div className="parameter-form-group">

            <label>
              Description
            </label>

            <input
              type="text"

              value={
                parameter.description
              }

              disabled
            />

          </div>



          {/* UNIT */}

          <div className="parameter-form-group">

            <label>
              Display Unit
            </label>

            <select
              value={
                selectedUnit
              }

              onChange={(e) =>
                setSelectedUnit(
                  e.target.value
                )
              }
            >

              {
                parameter
                  .availableUnits
                  .map(
                    (unit) => (

                      <option
                        key={unit}
                        value={unit}
                      >

                        {unit}

                      </option>

                    )
                  )
              }

            </select>

          </div>



          {/* DECIMAL PRECISION */}

          <div className="parameter-form-group">

            <label>
              Decimal Precision
            </label>


            <div className="decimal-options">


              <button
                type="button"

                className={
                  decimalPlaces === 0
                    ? "decimal-option decimal-option-active"
                    : "decimal-option"
                }

                onClick={() =>
                  setDecimalPlaces(0)
                }
              >

                <strong>
                  XX
                </strong>

                <span>
                  21
                </span>

              </button>



              <button
                type="button"

                className={
                  decimalPlaces === 1
                    ? "decimal-option decimal-option-active"
                    : "decimal-option"
                }

                onClick={() =>
                  setDecimalPlaces(1)
                }
              >

                <strong>
                  XX.X
                </strong>

                <span>
                  21.4
                </span>

              </button>



              <button
                type="button"

                className={
                  decimalPlaces === 2
                    ? "decimal-option decimal-option-active"
                    : "decimal-option"
                }

                onClick={() =>
                  setDecimalPlaces(2)
                }
              >

                <strong>
                  XX.XX
                </strong>

                <span>
                  21.44
                </span>

              </button>



              <button
                type="button"

                className={
                  decimalPlaces === 3
                    ? "decimal-option decimal-option-active"
                    : "decimal-option"
                }

                onClick={() =>
                  setDecimalPlaces(3)
                }
              >

                <strong>
                  XX.XXX
                </strong>

                <span>
                  21.435
                </span>

              </button>



              <button
                type="button"

                className={
                  decimalPlaces === 4
                    ? "decimal-option decimal-option-active"
                    : "decimal-option"
                }

                onClick={() =>
                  setDecimalPlaces(4)
                }
              >

                <strong>
                  XX.XXXX
                </strong>

                <span>
                  21.4354
                </span>

              </button>


            </div>

          </div>



          {/* PREVIEW */}

          <div className="parameter-preview">

            <div>

              <small>
                Preview
              </small>

              <p>
                How the value will
                appear in the dashboard.
              </p>

            </div>


            <strong>

              {
                exampleValue.toFixed(
                  decimalPlaces
                )
              }

              {" "}

              {selectedUnit}

            </strong>

          </div>

        </div>



        {/* ACTIONS */}

        <div className="parameter-modal-actions">

          <button
            type="button"
            className="parameter-cancel-button"

            onClick={
              onClose
            }
          >
            Cancel
          </button>


          <button
            type="button"
            className="parameter-save-button"

            onClick={
              handleSave
            }
          >
            Save Changes
          </button>

        </div>


      </div>

    </div>
  )
}


export default EditParameterModal